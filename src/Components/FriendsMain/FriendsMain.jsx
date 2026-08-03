import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ContactContext } from '../../Context/ContactContext'
import { contact_status } from '../../mockData/contactStatus'
import './FriendsMain.css'


const initial_friends = [
    { id: 1, name: "Juan Pérez", status: contact_status[1] },
    { id: 2, name: "María Gómez", status: contact_status[2] },
    { id: 3, name: "Carlos Ruiz", status: contact_status[3] },
    { id: 4, name: "Lucía Fernández", status: contact_status[4] },
]

const status_labels = { online: "En línea", idle: "Ausente", dnd: "No molestar" }

const FriendsMain = ({ onBackMobile }) => {
    const { createContact, openProfileModal } = useContext(ContactContext)
    const navigate = useNavigate()
    const [tab, setTab] = useState("online")
    const [search, setSearch] = useState("")
    const [friends, setFriends] = useState(initial_friends)
    const [username, setUsername] = useState("")

    const visible_friends = friends
        .filter(friend => tab === "all" || friend.status !== "offline")
        .filter(friend => friend.name.toLowerCase().includes(search.toLowerCase()))

    function handleAddFriend(e) {
        e.preventDefault()
        if (!username.trim()) return

        
        const new_contact = createContact(username.trim())
        setFriends([...friends, { id: new_contact.id, name: username.trim(), status: "online" }])
        navigate(`/contact/${new_contact.id}`)
    }

    return (
        <div className="friends-main">
            <div className="friends-topbar">
                <div className="friends-topbar-left">
                    <button className="friends-back-btn" onClick={onBackMobile} title="Volver a los chats">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                    </button>
                    <span className="friends-title">Amigos</span>
                    <div className="topbar-divider"></div>
                    <button className={`friends-tab${tab === "online" ? " active" : ""}`} onClick={() => setTab("online")}>En línea</button>
                    <button className={`friends-tab${tab === "all" ? " active" : ""}`} onClick={() => setTab("all")}>Todos</button>
                    <button className="friends-tab" title="Pendiente">Pendiente</button>
                    <button className={`friends-tab add-friend-tab${tab === "add" ? " active" : ""}`} onClick={() => setTab("add")}>Añadir amigo</button>
                </div>
            </div>

            <div className="friends-body">
                <div className="friends-list-panel">
                    {tab === "add" ? (
                        <div className="add-friend-panel">
                            <h2>Añadir amigo</h2>
                            <p className="add-friend-desc">Puedes añadir amigos con su nombre de usuario de Discord.</p>
                            <form className="add-friend-form" onSubmit={handleAddFriend}>
                                <input
                                    type="text"
                                    placeholder="Introduce un nombre de usuario"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                />
                                <button type="submit" disabled={!username.trim()}>Enviar solicitud de amistad</button>
                            </form>
                        </div>
                    ) : (
                        <>
                            <div className="friends-search">
                                <input type="text" placeholder="Buscar" value={search} onChange={(e) => setSearch(e.target.value)} />
                            </div>

                            <p className="list-section-title">
                                {tab === "online" ? "Conectado" : "Todos"} — {visible_friends.length}
                            </p>

                            <div className="friends-list">
                                {visible_friends.map(friend => (
                                    <div className="friend-row" key={friend.id}>
                                        <div 
                                            className="friend-avatar-wrapper"
                                            onClick={() => openProfileModal(friend.id)}
                                            style={{ cursor: 'pointer' }}
                                            title={`Ver perfil de ${friend.name}`}
                                        >
                                            <div className="friend-avatar">{friend.name.charAt(0)}</div>
                                            <span className={`friend-status-dot ${friend.status}`}></span>
                                        </div>
                                        <div className="friend-info">
                                            <p className="friend-name">{friend.name}</p>
                                            <p className="friend-sub">{status_labels[friend.status]}</p>
                                        </div>
                                        <Link to={`/contact/${friend.id}`} className="icon-btn" title="Enviar mensaje">💬</Link>
                                    </div>
                                ))}
                                {visible_friends.length === 0 && <p className="empty-list-msg">No hay nadie por aquí...</p>}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default FriendsMain
