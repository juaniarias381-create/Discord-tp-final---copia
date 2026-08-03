import React, { useContext, useState, useEffect, useRef } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import { getContactStatus } from '../../mockData/contactStatus'
import { useNavigate } from 'react-router'
import './UserProfileModal.css'

const UserProfileModal = () => {
    const { profileContact, closeProfileModal, sendMessageToContact } = useContext(ContactContext)
    const [dmMessage, setDmMessage] = useState('')
    const navigate = useNavigate()
    const modalRef = useRef(null)


    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                closeProfileModal()
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [closeProfileModal])

    if (!profileContact) return null

    const handleOverlayClick = (e) => {
        if (e.target.classList.contains('user-profile-overlay')) {
            closeProfileModal()
        }
    }

    const handleSendDM = (e) => {
        e.preventDefault()
        if (!dmMessage.trim()) return


        sendMessageToContact(profileContact.id, dmMessage.trim(), true)


        setDmMessage('')


        closeProfileModal()


        navigate(`/contact/${profileContact.id}`)
    }

    const initial = profileContact.name ? profileContact.name.charAt(0).toUpperCase() : '?'
    const status = getContactStatus(profileContact.id)


    const statusTranslation = {
        online: "Conectado",
        idle: "Ausente",
        dnd: "No molestar",
        offline: "Desconectado"
    }

    return (
        <div className="user-profile-overlay" onClick={handleOverlayClick}>
            <div className="user-profile-card animate-fade-in" ref={modalRef}>
                {/* Banner de Fondo */}
                <div
                    className="user-profile-banner"
                    style={{ background: profileContact.bannerColor || '#5865f2' }}
                >
                    {/* Botón Cerrar */}
                    <button className="user-profile-close-btn" onClick={closeProfileModal} aria-label="Cerrar perfil">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                {/* Contenedor de Avatar */}
                <div className="user-profile-avatar-container">
                    <div className="user-profile-avatar">
                        {initial}
                    </div>
                    {/* Indicador de Estado */}
                    <span className={`user-profile-status-badge ${status}`} title={`Estado: ${statusTranslation[status] || status}`}></span>
                </div>

                {/* Insignias estilo Discord (Badges) */}
                <div className="user-profile-badges">
                    {/* Nitro Badge */}
                    <div className="user-badge" title="Suscriptor de Nitro">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19.117 7.212c-.1-.132-.234-.236-.388-.302-2.146-.917-5.385-1.503-6.732-1.503-1.343 0-4.582.585-6.728 1.503a.757.757 0 00-.389.302L3.102 10.66a.776.776 0 00.082.946c1.18 1.34 3.738 3.513 5.485 3.967a.784.784 0 00.672-.189l2.127-1.921c.29-.263.729-.263 1.02 0l2.127 1.921c.203.183.473.262.735.215a.775.775 0 00.485-.292c1.69-.475 4.14-2.585 5.305-3.901a.778.778 0 00.09-.942l-2.113-3.452zM12 11c-.553 0-1-.448-1-1s.447-1 1-1c.552 0 1 .448 1 1s-.448 1-1 1z" />
                        </svg>
                    </div>
                    {/* Active Developer Badge */}
                    <div className="user-badge" title="Desarrollador Activo de Apps">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 14c-2.206 0-4-1.794-4-4s1.794-4 4-4 4 1.794 4 4-1.794 4-4 4z" />
                        </svg>
                    </div>
                </div>

                {/* Cuerpo de la Tarjeta */}
                <div className="user-profile-body">
                    {/* Nombres y Estado Personalizado */}
                    <div className="user-profile-header-info">
                        <h2 className="user-profile-display-name">{profileContact.name}</h2>
                        <div className="user-profile-username">@{profileContact.username}</div>
                        {profileContact.customStatus && (
                            <div className="user-profile-custom-status">
                                {profileContact.customStatus}
                            </div>
                        )}
                    </div>

                    <div className="user-profile-divider"></div>

                    {/* Sección: Sobre Mí */}
                    <div className="user-profile-section">
                        <h3 className="user-profile-section-title">Sobre mí</h3>
                        <p className="user-profile-bio">{profileContact.bio || 'Este usuario no tiene biografía.'}</p>
                    </div>

                    {/* Sección: Miembro Desde */}
                    <div className="user-profile-section">
                        <h3 className="user-profile-section-title">Miembro desde</h3>
                        <p className="user-profile-date">{profileContact.memberSince || '12 de ene. de 2023'}</p>
                    </div>

                    {/* Sección: Roles */}
                    <div className="user-profile-section">
                        <h3 className="user-profile-section-title">Roles</h3>
                        <div className="user-profile-roles-container">
                            {profileContact.roles && profileContact.roles.map((role, idx) => (
                                <div key={idx} className="user-profile-role-tag">
                                    <span className="role-dot"></span>
                                    <span className="role-name">{role}</span>
                                </div>
                            ))}
                            {(!profileContact.roles || profileContact.roles.length === 0) && (
                                <div className="user-profile-role-tag">
                                    <span className="role-dot" style={{ backgroundColor: '#7f8c8d' }}></span>
                                    <span className="role-name">Amigo</span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="user-profile-divider"></div>

                    {/* Enviar Mensaje Directo */}
                    <form onSubmit={handleSendDM} className="user-profile-dm-form">
                        <input
                            type="text"
                            placeholder={`Enviar mensaje a @${profileContact.username}`}
                            value={dmMessage}
                            onChange={(e) => setDmMessage(e.target.value)}
                            className="user-profile-dm-input"
                        />
                    </form>
                </div>
            </div>
        </div>
    )
}

export default UserProfileModal
