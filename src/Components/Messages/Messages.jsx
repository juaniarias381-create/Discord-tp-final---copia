import { useContext, useState } from "react"
import EmojiPicker, { Theme } from "emoji-picker-react"
import TextareaAutosize from "react-textarea-autosize"
import MessagesList from "./MessagesList"
import { ContactContext } from "../../Context/ContactContext"
import "./Messages.css"

function Messages() {
    const { contact_selected, deleteMessageById, deleteAllMessages, createMessage } = useContext(ContactContext)
    const [messageText, setMessageText] = useState("")
    const [showEmojiPicker, setShowEmojiPicker] = useState(false)

    function handleCreateMessage(event) {
        event.preventDefault()

        if (messageText.trim() === "") {
            return
        }

        createMessage(event.target.message.value, true)
        event.target.reset()
        setMessageText("")
    }

    function handleEmojiClick(emojiData) {
        setMessageText(messageText + emojiData.emoji)
        setShowEmojiPicker(false)
    }

    function handleKeyDown(event) {
        // Enter manda el mensaje, Shift+Enter hace un salto de línea
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault()
            event.target.form.requestSubmit()
        }
    }

    return (
        <div className="chat-body">
            <div className="chat-messages">
                <button onClick={deleteAllMessages}>Eliminar historial</button>
                <MessagesList />
            </div>

            <form onSubmit={handleCreateMessage} className="message-form">
                <button type="button" className="icon-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
                    </svg>
                </button>

                <div className="emoji-wrapper">
                    <button
                        type="button"
                        className="icon-btn"
                        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"></circle>
                            <circle cx="9" cy="10" r="1.5" fill="currentColor"></circle>
                            <circle cx="15" cy="10" r="1.5" fill="currentColor"></circle>
                            <path d="M8 14c1.333 1 2.667 1.5 4 1.5s2.667-.5 4-1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
                        </svg>
                    </button>

                    {showEmojiPicker && (
                        <div className="emoji-picker-container">
                            <EmojiPicker
                                theme={Theme.DARK}
                                onEmojiClick={handleEmojiClick}
                                width={320}
                                height={400}
                            />
                        </div>
                    )}
                </div>

                <TextareaAutosize
                    id="message"
                    name="message"
                    placeholder="Escribe un mensaje"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    minRows={1}
                    maxRows={6}
                />
                <button type="submit" className="icon-btn mic-btn">
                    {messageText.trim() === "" ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <rect x="9" y="4" width="6" height="10" rx="3" stroke="currentColor" strokeWidth="2"></rect>
                            <path d="M5 11a7 7 0 0014 0M12 18v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
                        </svg>
                    ) : (
                        "➤"
                    )}
                </button>
            </form>
        </div>
    )
}
export default Messages


