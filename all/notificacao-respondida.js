(async () => {
    const INSTANCE_KEY = "__setupNinjaAnswerNotificationsInitialized"
    if (window[INSTANCE_KEY]) return
    window[INSTANCE_KEY] = true

    const DB_NAME = "SetupNinjaDB"
    const STORE_NAME = "answer_status"
    const STORE_NAME_ANSWERED = "questions_answered"
    const API_URL = "https://api.setupninjainfo.com.br/customers/"
    const CHECK_INTERVAL_MS = 10 * 60 * 1000
    const MAX_CONCURRENT_CHECKS = 3

    const CHANNEL_NAME = "setup-ninja-answer-status"
    const channel = typeof BroadcastChannel === "function" ? new BroadcastChannel(CHANNEL_NAME) : null
    const escapeHtml = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;")
    let dbPromise
    let activePopup

    function getDb() {
        dbPromise ??= openDb(DB_NAME, STORE_NAME).then(db => {
            db.addEventListener("versionchange", () => {
                db.close()
                dbPromise = undefined
            }, { once: true })
            return db
        }).catch(error => {
            dbPromise = undefined
            throw error
        })
        return dbPromise
    }

    function read(request) {
        return new Promise((resolve, reject) => {
            request.onsuccess = () => resolve(request.result)
            request.onerror = () => reject(request.error)
        })
    }

    async function updateStatus(id, changes, onlyIfUnread = false) {
        const db = await getDb()
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, "readwrite")
            const store = tx.objectStore(STORE_NAME)
            const request = store.get(id)
            let updated = false

            tx.oncomplete = () => resolve(updated)
            tx.onabort = () => reject(tx.error ?? new Error("Grava??o da notifica??o cancelada"))
            request.onsuccess = () => {
                const current = request.result
                if (!current || (onlyIfUnread && current.viewed)) return
                const next = { ...current, ...changes }
                if (store.keyPath === null) store.put(next, id)
                else store.put(next)
                updated = true
            }
        })
    }

    const notifyChange = (id, viewed) => {
        void window.updateNotificationList?.()
        channel?.postMessage({ id, viewed })
    }

    channel?.addEventListener("message", ({ data }) => {
        if (data?.viewed && activePopup?.id === data.id) activePopup.dismiss()
    })

    async function syncActivePopup() {
        const popup = activePopup
        if (document.hidden || !popup) return
        try {
            const db = await getDb()
            const store = db.transaction(STORE_NAME).objectStore(STORE_NAME)
            const current = await read(store.get(popup.id))
            if (activePopup === popup && (!current || current.viewed)) popup.dismiss()
        } catch (error) {
            console.error("[AnswerNotification] Falha ao sincronizar visualiza??o:", error)
        }
    }

    const hasAnswer = data => typeof data?.answer?.text === "string" &&
        data.question && data.product

    async function getAnswerFromAPI(id) {
        for (let retry = 0; ; retry++) {
            const response = await fetch(API_URL + "questions/answers/_id/" + encodeURIComponent(id))
            if (response.status === 429) {
                if (retry === 3) {
                    await updateStatus(id, { last_checked_at: Date.now() })
                    return null
                }

                const retryAfter = response.headers.get("Retry-After")
                const delay = /^\d+$/.test(retryAfter ?? "")
                    ? Number(retryAfter) * 1000
                    : Date.parse(retryAfter) - Date.now()
                await new Promise(resolve => setTimeout(resolve, Number.isFinite(delay) ? Math.max(0, delay) : 60_000))
                continue
            }

            if (!response.ok) throw new Error("HTTP " + response.status)
            const json = await response.json()
            const details = json?.data?.[0]
            const changes = { last_checked_at: Date.now() }
            if (hasAnswer(details)) {
                changes.status = "answered"
                changes.answer = details.answer.text
                changes.answer_details = details
            }

            const updated = await updateStatus(id, changes)
            if (updated && changes.answer_details) {
                notifyChange(id, false)
                return details
            }
            return null
        }
    }

    async function checkAnswer({ id, item }) {
        try {
            if (item.status === "answered") {
                if (hasAnswer(item.answer_details)) return item.answer_details
                const db = await getDb()
                if (db.objectStoreNames.contains(STORE_NAME_ANSWERED)) {
                    const store = db.transaction(STORE_NAME_ANSWERED).objectStore(STORE_NAME_ANSWERED)
                    const cached = await read(store.get(id))
                    if (hasAnswer(cached?.data?.[0])) return cached.data[0]
                }
            }

            if (Date.now() - (item.last_checked_at || 0) < CHECK_INTERVAL_MS) return null
            return await getAnswerFromAPI(id)
        } catch (error) {
            console.error("[AnswerNotification] Falha ao consultar resposta:", error)
            return null
        }
    }

    const answerChecks = new Map()
    let pending

    function prefetch(index) {
        if (index < pending.length && !answerChecks.has(index)) {
            answerChecks.set(index, checkAnswer(pending[index]))
        }
        return answerChecks.get(index)
    }

    async function showNextAnswer(fromIndex = 0) {
        try {
            for (let index = fromIndex; index < fromIndex + MAX_CONCURRENT_CHECKS; index++) {
                prefetch(index)
            }

            for (let index = fromIndex; index < pending.length; index++) {
                const details = await prefetch(index)
                const { id } = pending[index]
                if (details) {
                    const db = await getDb()
                    const store = db.transaction(STORE_NAME).objectStore(STORE_NAME)
                    const current = await read(store.get(id))
                    if (current && !current.viewed) {
                        showAnswerNotification(id, details, index)
                        return
                    }
                }
                prefetch(index + MAX_CONCURRENT_CHECKS)
            }
        } catch (error) {
            console.error("[AnswerNotification] Falha ao abrir notifica??o:", error)
        }
    }

    const showAnswerNotification = (id, data, currentIndex) => {

        const showAnswerModal = (data) => {
            const answerBg = document.createElement("div")
            answerBg.className = "answer-bg-modal"

            const date = new Date(data.question.date)
            const formatData = date.toLocaleDateString("pt-BR")

            const stpDate = new Date(data.answer.date)
            const stpFormatData = stpDate.toLocaleDateString("pt-BR")

            answerBg.innerHTML = `
        <div class="answer-dt-window">
          <div class="answer-w-top">
            <div class="answer-w-t-left">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#a)" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.168 8.333a8.333 8.333 0 1 1-4.001-5.554"/><path d="m7.5 9.167 2.5 2.5 8.333-8.334"/></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h20v20H0z"/></clipPath></defs></svg>
              <h2>Sua pergunta foi respondida!</h2>
            </div>
            <div class="answer-w-t-right">
              <button id="close-answer-bg"><svg viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="m11.25 3.75-7.5 7.5m0-7.5 7.5 7.5" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
            </div>
          </div>

          <div class="answer-w-body">
            <div class="answer-b-product-details"> 
              <div class="answer-product-photo">
                <img src="https://cdn.dooca.store/174137/products/${escapeHtml(data.product.img)}" alt="${escapeHtml(data.product.name)}">
              </div>
              <div class="answer-product-infos">
                <h3>${escapeHtml(data.product.name)}</h3>
                <div class="cupons-product-info">
                  <span><svg fill="#00ce3e" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><g stroke-width="0"/><g stroke-linecap="round" stroke-linejoin="round"/><path d="M11.917 11.71a2.05 2.05 0 0 1-1.454-.602l-2.1-2.1a.4.4 0 0 0-.551 0l-2.108 2.108a2.04 2.04 0 0 1-1.454.602h-.414l2.66 2.66c.83.83 2.177.83 3.007 0l2.667-2.668zM4.25 4.282c.55 0 1.066.214 1.454.602l2.108 2.108a.39.39 0 0 0 .552 0l2.1-2.1a2.04 2.04 0 0 1 1.453-.602h.253L9.503 1.623a2.127 2.127 0 0 0-3.007 0l-2.66 2.66h.414z"/><path d="m14.377 6.496-1.612-1.612a.3.3 0 0 1-.114.023h-.733c-.379 0-.75.154-1.017.422l-2.1 2.1a1.005 1.005 0 0 1-1.425 0L5.268 5.32a1.45 1.45 0 0 0-1.018-.422h-.9a.3.3 0 0 1-.109-.021L1.623 6.496c-.83.83-.83 2.177 0 3.008l1.618 1.618a.3.3 0 0 1 .108-.022h.901c.38 0 .75-.153 1.018-.421L7.375 8.57a1.034 1.034 0 0 1 1.426 0l2.1 2.1c.267.268.638.421 1.017.421h.733q.06.001.114.024l1.612-1.612c.83-.83.83-2.178 0-3.008z"/></svg> 15% OFF NO PIX</span>
                </div>
              </div>
            </div>

            <div class="answer-w-chat">
              <div class="answer-chat-message message-right">
                <div class="l1">
                  <span class="answer-customer-alias">
                    ${escapeHtml(data.question.customer?.alias)}
                  </span>
                  <div class="message-bobble-wrapper">
                    <div class="answer-message-wrapper">
                      <p>
                        ${escapeHtml(data.question.text)}
                      </p>
                      <div class="tracinho"></div>
                    </div>
                    <div class="answer-message-bottom-f">
                      ${data.question.likes && data.question.likes >= 1 ? `
                        <div class="answer-like-container">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" xml:space="preserve"><path d="M11 24V14H5v12h6v-2.4h0c1.5 1.6 4.1 2.4 6.2 2.4h6.5c1.1 0 2.1-.8 2.3-2l1.5-8.6c.3-1.5-.9-2.4-2.3-2.4H20V6.4C20 5.1 18.7 4 17.4 4h0C16.1 4 15 5.1 15 6.4v0c0 1.6-.5 3.1-1.4 4.4l-2.6 3" style="fill:none;stroke:#00CE3E;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:10"></path></svg>
                          <span>${escapeHtml(data.question.likes)}</span>
                        </div>
                      ` : ``}
                      <span class="answer-question-date">${formatData}</span>
                  </div>
                  </div>
                </div>

                <div class="l2">
                  <img src="https://cdn.dooca.store/174137/files/ninja-customer-icone-usqpr.png" alt="ninja da Setup Ninja"/>
                </div>
              </div>
              <div class="answer-chat-message message-left">
                <div class="l2">
                  <img src="https://cdn.dooca.store/174137/files/ninja-atendente-suw1y.png" alt="ninja da Setup Ninja"/>
                </div>
                <div class="l1">
                  <span class="answer-customer-alias">
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.406 5.388a2.5 2.5 0 0 1 2.988-2.982 2.5 2.5 0 0 1 4.212 0 2.5 2.5 0 0 1 2.988 2.988 2.5 2.5 0 0 1 0 4.212 2.5 2.5 0 0 1-2.981 2.988 2.5 2.5 0 0 1-4.22 0 2.5 2.5 0 0 1-2.987-2.981 2.5 2.5 0 0 1 0-4.225" fill="#fd7710"/><path d="m5.625 7.5 1.25 1.25 2.5-2.5" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> Atendente ${escapeHtml(data.answer.user)}
                  </span>
                  <div class="answer-message-wrapper">
                    <p>
                      ${escapeHtml(data.answer.text)}
                    </p>
                    <div class="tracinho"></div>
                  </div>
                  <span class="answer-question-date">${stpFormatData}</span>
                </div>
              </div>
            </div>

            <div class="answer-w-footer">
              <a href="https://www.setupninja.com.br/${escapeHtml(String(data.product.link ?? "").replace(/^\/+/, ""))}?utm_source=setupninja&utm_medium=answermodal">
                Ver produto na Loja <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 8.5 5.5 6 3 3.5m3.5 5L9 6 6.5 3.5" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </a>
            </div>
          </div>
        </div>
      `

            const handleModalClose = () => {
                if (!answerBg.isConnected) return
                answerBg.remove()

                void showNextAnswer(currentIndex + 1)
            }

            answerBg.addEventListener("mousedown", (e) => {
                if (e.target == answerBg) handleModalClose()
            })

            answerBg.querySelector("#close-answer-bg").addEventListener("click", () => {
                handleModalClose()
            })

            document.body.insertAdjacentElement("beforeend", answerBg)
        }

        const buildNotEle = (data) => {
            const notDiv = document.createElement("div")
            notDiv.className = "answer-notification-popup"
            notDiv.innerHTML = `
      <div class="answer-notification-header">
        <div class="answer-notification-header-left">
          <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#a)" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.99 12.25a1.167 1.167 0 0 0 2.02 0m4.823-7.583c0-1.342-.466-2.509-1.166-3.5M1.903 8.94a.583.583 0 0 0 .43.977h9.334a.584.584 0 0 0 .431-.976c-.775-.8-1.598-1.65-1.598-4.274a3.5 3.5 0 0 0-7 0c0 2.624-.823 3.474-1.597 4.273m.43-7.773c-.7.991-1.166 2.158-1.166 3.5"/></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h14v14H0z"/></clipPath></defs></svg>
          <h2 class="answer-title">Sua pergunta foi respondida!</h2>
        </div>
        <div class="answer-notification-header-right">
          <button id="close-answer-notification"><svg viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="m11.25 3.75-7.5 7.5m0-7.5 7.5 7.5" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        </div>
      </div>

      <div class="answer-notification-body">
        <div class="answer-notification-body-wrapper">
          <div class="answer-notification-photo">
            <img src="https://cdn.dooca.store/174137/products/${escapeHtml(data.product.img)}" />
          </div>
          <div class="answer-notification-text">
            <p>❝${data.answer.text.length > 80 ? escapeHtml(data.answer.text.slice(0, 80)) + "..." : escapeHtml(data.answer.text)}❞</p>
          </div>
        </div>
      </div>

      <div class="answer-notification-footer">
        <button id="see-answer-button" type="button">Ver resposta <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 8.5 5.5 6 3 3.5m3.5 5L9 6 6.5 3.5" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      </div>
      `

            const closePopup = () => {
                if (activePopup?.id !== id) return false
                activePopup = undefined
                notDiv.remove()
                return true
            }
            const dismiss = () => {
                if (closePopup()) void showNextAnswer(currentIndex + 1)
            }
            activePopup = { id, dismiss }

            const closeButton = notDiv.querySelector("#close-answer-notification")
            const seeButton = notDiv.querySelector("#see-answer-button")
            closeButton.addEventListener("click", dismiss)
            seeButton.addEventListener("click", async () => {
                seeButton.disabled = closeButton.disabled = true
                try {
                    const marked = await updateStatus(id, {
                        status: "answered",
                        answer: data.answer.text,
                        answer_details: data,
                        viewed: true
                    }, true)
                    if (!marked) {
                        dismiss()
                        return
                    }
                    notifyChange(id, true)
                    if (closePopup()) showAnswerModal(data)
                } catch (error) {
                    console.error("[AnswerNotification] Falha ao marcar resposta como visualizada:", error)
                    seeButton.disabled = closeButton.disabled = false
                }
            })

            return notDiv
        }

        document.body.insertAdjacentElement("beforeend", buildNotEle(data))
    }

    try {
        const db = await getDb()
        const store = db.transaction(STORE_NAME).objectStore(STORE_NAME)
        const [keys, items] = await Promise.all([read(store.getAllKeys()), read(store.getAll())])
        pending = items.map((item, index) => ({ id: keys[index], item })).filter(({ item }) =>
            !item.viewed && (item.status === "answered" || Date.now() - (item.last_checked_at || 0) >= CHECK_INTERVAL_MS)
        )
        document.addEventListener("visibilitychange", syncActivePopup)
        await showNextAnswer()
    } catch (error) {
        channel?.close()
        window[INSTANCE_KEY] = false
        console.error("[AnswerNotification] Falha ao carregar perguntas:", error)
    }
})()
