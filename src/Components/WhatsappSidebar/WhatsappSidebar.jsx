import React, { useContext, useState } from 'react'
import { Link, useParams } from 'react-router'
import { ContactContext } from '../../Context/ContactContext'
import { getContactStatus } from '../../mockData/contactStatus'
import './WhatsappSidebar.css'

// Servidores de ejemplo para el rail izquierdo (mock, no vienen del context)
const mock_servers = [
    { id: 1, label: "HR" },
    { id: 2, label: "GA" },
    { id: 3, label: "TS" },
    { id: 4, label: "UK" },
    { id: 5, label: "SP" },
]

const WhatsappSidebar = ({ onAddFriendClick }) => {
    const { contacts, openProfileModal } = useContext(ContactContext)
    const { contact_id } = useParams()
    const [search, setSearch] = useState("")

    const filtered_contacts = contacts.filter(
        contact => contact.name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="sidebar-wrapper">
            <nav className="server-rail">
                <Link to="/" className="server-icon home-icon" title="Inicio">
                    <svg width="28" height="20" viewBox="0 0 28 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M23.7 2.5A20.9 20.9 0 0018.4.8a.1.1 0 00-.1.05c-.23.4-.48.93-.66 1.35a19.3 19.3 0 00-5.8 0c-.18-.42-.44-.95-.67-1.35a.1.1 0 00-.1-.05 20.8 20.8 0 00-5.3 1.7.1.1 0 00-.05.04C2.4 6.7 1.5 10.8 1.9 14.8a.09.09 0 00.04.07 21 21 0 006.3 3.2.1.1 0 00.11-.04c.5-.68.94-1.4 1.32-2.14a.1.1 0 00-.05-.13 13.8 13.8 0 01-2-.94.1.1 0 010-.16c.13-.1.27-.2.4-.3a.1.1 0 01.1-.02c4.2 1.9 8.7 1.9 12.85 0a.1.1 0 01.1.01c.13.1.27.21.4.31a.1.1 0 010 .16c-.64.37-1.3.68-2 .94a.1.1 0 00-.05.13c.4.74.83 1.45 1.32 2.13a.1.1 0 00.11.04 21 21 0 006.3-3.2.1.1 0 00.05-.06c.5-4.6-.65-8.68-2.9-12.26a.08.08 0 00-.05-.04zM9.7 12.3c-1.27 0-2.3-1.17-2.3-2.6 0-1.44 1.02-2.6 2.3-2.6 1.28 0 2.32 1.18 2.3 2.6 0 1.43-1.02 2.6-2.3 2.6zm8.6 0c-1.26 0-2.3-1.17-2.3-2.6 0-1.44 1.02-2.6 2.3-2.6 1.28 0 2.32 1.18 2.3 2.6 0 1.43-1 2.6-2.3 2.6z"></path>
                    </svg>
                </Link>

                <div className="rail-divider"></div>

                {mock_servers.map(server => (
                    <div key={server.id} className="server-icon" title={server.label}>
                        {server.label}
                    </div>
                ))}

                <div className="server-icon add-server" title="Añadir un servidor">+</div>
            </nav>

            <aside className="sidebar">
                {/* Este bloque solo se ve en celular (ver media query en el CSS) */}
                <div className="mobile-sidebar-header">
                    <h2 className="mobile-sidebar-title">Mensajes</h2>
                    <div className="mobile-sidebar-actions">
                        <button className="mobile-action-btn" title="Buscar">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2"></circle>
                                <path d="M20 20l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
                            </svg>
                        </button>
                        <button className="mobile-action-btn" title="Mensajes directos">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8"></rect>
                                <path d="M4 6.5l8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path>
                            </svg>
                        </button>
                        <button className="mobile-add-friend-btn" onClick={onAddFriendClick}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.8"></circle>
                                <path d="M3.5 19c.5-3.5 3-5 5.5-5s5 1.5 5.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
                                <path d="M17.5 8v5M15 10.5h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
                            </svg>
                            <span className="mobile-add-friend-label">Añadir amigos</span>
                        </button>
                        <button className="mobile-action-btn mobile-compose-btn" title="Nuevo mensaje">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"></path>
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="sidebar-search">
                    <input
                        type="text"
                        placeholder="Busca o inicia una conversación"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="sidebar-list">
                    {
                        filtered_contacts.map(
                            (contact) => {
                                const isActive = Number(contact_id) === contact.id
                                const status = getContactStatus(contact.id)
                                return (
                                    <Link
                                        to={`/contact/${contact.id}`}
                                        key={contact.id}
                                        className={`contact-item${isActive ? ' active' : ''}`}
                                    >
                                        <div 
                                            className="contact-avatar-wrapper"
                                            onClick={(e) => {
                                                e.preventDefault()
                                                e.stopPropagation()
                                                openProfileModal(contact.id)
                                            }}
                                            title={`Ver perfil de ${contact.name}`}
                                        >
                                            <div className="contact-avatar">
                                                {contact.name.charAt(0)}
                                            </div>
                                            <span className={`status-dot ${status}`}></span>
                                        </div>
                                        <div className="contact-info">
                                            <h3 className="contact-name">{contact.name}</h3>
                                            <p className="contact-preview">{contact.lastMessage}</p>
                                        </div>
                                    </Link>
                                )
                            }
                        )
                    }
                </div>

                <div className="sidebar-user-bar">
                    <div className="user-avatar-wrapper">
                        <div className="contact-avatar">J</div>
                        <span className="status-dot online"></span>
                    </div>
                    <div className="user-info">
                        <p className="username">JuaniArias0</p>
                        <p className="user-status">Shikira, Burna Boy</p>
                    </div>
                    <div className="user-actions">
                        <button className="icon-btn" title="Silenciar micrófono">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="1.8"></rect>
                                <path d="M5 11a7 7 0 0014 0M12 18v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
                            </svg>
                        </button>
                        <button className="icon-btn" title="Silenciar auriculares">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path d="M4 13v-1a8 8 0 0116 0v1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
                                <rect x="2.5" y="13" width="4" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8"></rect>
                                <rect x="17.5" y="13" width="4" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8"></rect>
                            </svg>
                        </button>
                        <button className="icon-btn" title="Ajustes de usuario">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8"></circle>
                                <path d="M19.4 13a1.7 1.7 0 00.3 1.9l.1.1a2 2 0 11-2.9 2.9l-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.6V19a2 2 0 11-4 0v-.2a1.7 1.7 0 00-1-1.5 1.7 1.7 0 00-1.9.3l-.1.1a2 2 0 11-2.9-2.9l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.5-1H4a2 2 0 110-4h.2a1.7 1.7 0 001.5-1 1.7 1.7 0 00-.3-1.9l-.1-.1a2 2 0 112.9-2.9l.1.1a1.7 1.7 0 001.9.3H10a1.7 1.7 0 001-1.5V4a2 2 0 114 0v.2a1.7 1.7 0 001 1.6 1.7 1.7 0 001.9-.3l.1-.1a2 2 0 112.9 2.9l-.1.1a1.7 1.7 0 00-.3 1.9V10a1.7 1.7 0 001.6 1H20a2 2 0 110 4h-.2a1.7 1.7 0 00-1.6 1z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </aside>
        </div>
    )
}

export default WhatsappSidebar
