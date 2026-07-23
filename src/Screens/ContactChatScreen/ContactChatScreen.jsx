import React, { useContext } from 'react'
import { Link, useParams } from 'react-router'
import WhatsappSidebar from '../../Components/WhatsappSidebar/WhatsappSidebar'
import Messages from '../../Components/Messages/Messages'
import { ThemeContext } from '../../Context/ThemeContext'
import { ContactContext } from '../../Context/ContactContext'
import './ContactChatScreen.css'

const ContactChatScreen = () => {
    const {contact_selected} = useContext(ContactContext)
    if (!contact_selected) {
        return (
            <div >
                <WhatsappSidebar />
                <h2>Contacto no encontrado</h2>
                <Link to="/">Volver a inicio</Link>
            </div>
        )
    }
    return (
        <div className="chat-page">
            <WhatsappSidebar />
            <div className="chat-main">
            <h1 className="chat-header">{contact_selected.name}</h1>
            <Messages/>
            </div>
        </div>
    )
}

export default ContactChatScreen