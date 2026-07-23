import React, { useContext } from 'react'
import { Link, useParams } from 'react-router'
import { ContactContext } from '../../Context/ContactContext'
import './WhatsappSidebar.css'

const WhatsappSidebar = () => {
    const {contacts} = useContext(ContactContext)
    const { contact_id } = useParams()

    return (
        <aside className="sidebar">
            <h2 className="sidebar-header">Discord</h2>
            <div className="sidebar-list">
                {
                    contacts.map(
                        (contact) => {
                            const isActive = Number(contact_id) === contact.id
                            return (
                                <Link
                                    to={`/contact/${contact.id}`}
                                    key={contact.id}
                                    className={`contact-item${isActive ? ' active' : ''}`}
                                >
                                    <div className="contact-avatar">
                                        {contact.name.charAt(0)}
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
        </aside>
    )
}

export default WhatsappSidebar