import React, { useContext } from 'react'
import { Link, useParams } from 'react-router'
import WhatsappSidebar from '../../Components/WhatsappSidebar/WhatsappSidebar'
import Messages from '../../Components/Messages/Messages'
import { ThemeContext } from '../../Context/ThemeContext'
import { ContactContext } from '../../Context/ContactContext'
import './ContactChatScreen.css'

const ContactChatScreen = () => {
    const { contact_selected, openProfileModal } = useContext(ContactContext)
    if (!contact_selected) {
        return (
            <div className="chat-page">
                <WhatsappSidebar />
                <div className="chat-main chat-main-empty">
                    <h2>Contacto no encontrado</h2>
                    <Link to="/">Volver a inicio</Link>
                </div>
            </div>
        )
    }
    return (
        <div className="chat-page">
            <WhatsappSidebar />
            <div className="chat-main">
                <div className="chat-header">
                    <div className="chat-header-left">
                        <Link to="/" className="chat-back-btn" title="Volver a la lista">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                            </svg>
                        </Link>
                        <div 
                            className="chat-header-avatar"
                            onClick={() => openProfileModal(contact_selected.id)}
                            style={{ cursor: 'pointer' }}
                            title={`Ver perfil de ${contact_selected.name}`}
                        >
                            {contact_selected.name.charAt(0)}
                        </div>
                        <h1 className="chat-header-name">{contact_selected.name}</h1>
                    </div>

                    <div className="chat-header-right">
                        <button className="icon-btn" title="Llamada de voz">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path d="M4 4c0 9 7 16 16 16v-3.5a1 1 0 00-.8-1L15.5 14.7a1 1 0 00-1 .3l-1.2 1.4a12.3 12.3 0 01-5.7-5.7l1.4-1.2a1 1 0 00.3-1L7.5 4.8a1 1 0 00-1-.8H4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"></path>
                            </svg>
                        </button>

                        <button className="icon-btn" title="Videollamada">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <rect x="3" y="6" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.8"></rect>
                                <path d="M15 10l6-3v10l-6-3v-4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"></path>
                            </svg>
                        </button>

                        <button className="icon-btn" title="Mensajes fijados">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path d="M14.5 3.5l6 6-3 3-1-1-3.5 3.5.5 4-1.5 1.5-4-4-4.5 4.5-1-1L7 15l-4-4 1.5-1.5 4 .5 3.5-3.5-1-1 3-3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"></path>
                            </svg>
                        </button>

                        <button className="icon-btn" title="Añadir amigos al DM">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.7"></circle>
                                <path d="M3.5 19c.5-3.5 3-5 5.5-5s5 1.5 5.5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"></path>
                                <path d="M17.5 8v5M15 10.5h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"></path>
                            </svg>
                        </button>

                        <button className="icon-btn" title="Lista de miembros">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <circle cx="8.5" cy="7.5" r="3" stroke="currentColor" strokeWidth="1.7"></circle>
                                <path d="M3.5 19c.5-3.3 2.8-4.8 5-4.8s4.5 1.5 5 4.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"></path>
                                <circle cx="17" cy="8.5" r="2.2" stroke="currentColor" strokeWidth="1.6"></circle>
                                <path d="M14.8 19c.4-2.6 2-3.9 3.7-3.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"></path>
                            </svg>
                        </button>

                        <div className="chat-header-search">
                            <input type="text" placeholder={`Buscar ${contact_selected.name}`} />
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2"></circle>
                                <path d="M20 20l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
                            </svg>
                        </div>
                    </div>
                </div>
                <Messages/>
            </div>
        </div>
    )
}

export default ContactChatScreen