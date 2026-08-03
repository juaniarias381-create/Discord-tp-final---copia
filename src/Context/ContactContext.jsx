import { createContext, useState } from "react";
import { Outlet, useParams } from "react-router";
import UserProfileModal from "../Components/Modal/UserProfileModal";

const ContactContext = createContext()

const server_contacts = [
    {
        id: 1,
        name: "Juan Pérez",
        lastMessage: "Nos vemos mañana!",
        username: "juan_perez",
        customStatus: "🎮 Jugando a Valorant",
        bio: "Desarrollador web, entusiasta del código abierto y fanático del café ☕. Siempre listo para una partida rápida.",
        memberSince: "15 de oct. de 2021",
        bannerColor: "linear-gradient(135deg, #5865f2, #10b981)",
        roles: ["Amigo", "Desarrollador", "Staff"],
        messages: [
            {
                id: 1,
                sendByMe: false,
                content: "hola!"
            },
            {
                id: 2,
                sendByMe: true,
                content: "Todo bien!"
            },
            {
                id: 3,
                sendByMe: false,
                content: "Que tal?"
            },
            {
                id: 4,
                sendByMe: true,
                content: "Todo bien!"
            }
        ]
    },
    {
        id: 2,
        name: "María Gómez",
        lastMessage: "Dale, gracias 🙏",
        username: "maria_gomez",
        customStatus: "🎨 Diseñando cosas lindas",
        bio: "Diseñadora UX/UI ⚡. Me encantan las tipografías limpias, los gatos y el pixel art. ¡Hablemos de diseño!",
        memberSince: "22 de ene. de 2022",
        bannerColor: "linear-gradient(135deg, #ec4899, #f43f5e)",
        roles: ["Amigo", "Diseñadora", "VIP"],
        messages: [
            {
                id: 1,
                sendByMe: false,
                content: "hola!"
            },
            {
                id: 2,
                sendByMe: true,
                content: "Todo bien!"
            },
            {
                id: 3,
                sendByMe: false,
                content: "Que tal?"
            },
            {
                id: 4,
                sendByMe: true,
                content: "Todo bien!"
            }
        ]
    },
    {
        id: 3,
        name: "Carlos Ruiz",
        lastMessage: "Te mando el archivo",
        username: "carlos_ruiz",
        customStatus: "🎧 Escuchando Lofi Beats",
        bio: "Programador de sistemas y aficionado al ajedrez ♟️. Si no respondo, probablemente esté depurando punteros en C++.",
        memberSince: "5 de mar. de 2020",
        bannerColor: "linear-gradient(135deg, #f59e0b, #d97706)",
        roles: ["Amigo", "Moderador"],
        messages: [
            {
                id: 1,
                sendByMe: false,
                content: "hola!"
            },
            {
                id: 2,
                sendByMe: true,
                content: "Todo bien!"
            },
            {
                id: 3,
                sendByMe: false,
                content: "Que tal?"
            },
            {
                id: 4,
                sendByMe: true,
                content: "Todo bien!"
            }
        ]
    },
    {
        id: 4,
        name: "Lucía Fernández",
        lastMessage: "Jajaja sí",
        username: "lucia_fer",
        customStatus: "✨ Soñando despierta",
        bio: "Amante del anime, la música pop y el diseño digital. HypeSquad Balance ⚖️.",
        memberSince: "12 de dic. de 2023",
        bannerColor: "linear-gradient(135deg, #8b5cf6, #3b82f6)",
        roles: ["Amigo", "Server Booster"],
        messages: [
            {
                id: 1,
                sendByMe: false,
                content: "hola!"
            },
            {
                id: 2,
                sendByMe: true,
                content: "Todo bien!"
            },
            {
                id: 3,
                sendByMe: false,
                content: "Que tal?"
            },
            {
                id: 4,
                sendByMe: true,
                content: "Todo bien!"
            }
        ]
    },
]

function ContactContextProvider() {
    const [contacts, setContacts] = useState(server_contacts)
    const [profileContactId, setProfileContactId] = useState(null)

    const { contact_id } = useParams()

    let contact_selected = null

    if (contact_id) {
        contact_selected = contacts.find(contact => contact.id === Number(contact_id))
    }

    const profileContact = profileContactId
        ? contacts.find(contact => contact.id === Number(profileContactId))
        : null

    const openProfileModal = (contactId) => {
        setProfileContactId(contactId)
    }

    const closeProfileModal = () => {
        setProfileContactId(null)
    }

    function deleteMessageById(message_id) {
        const contacts_modified = contacts.map(
            (contact) => {
                if (contact.id === Number(contact_id)) {
                    const message_index = contact.messages.findIndex(message => message.id === Number(message_id))
                    contact.messages.splice(message_index, 1)
                }

                return contact
            }
        )
        setContacts(
            contacts_modified
        )
    }

    function createMessage(value, sendByMe) {
        const contacts_modified = contacts.map(
            (contact) => {
                if (contact.id === Number(contact_id)) {

                    const new_message = {
                        content: value,
                        sendByMe: sendByMe,
                        id: contact.messages.length + 1
                    }
                    contact.messages.push(new_message)
                }

                return contact
            }
        )
        setContacts(
            contacts_modified
        )
    }

    // Sobrecarga de createMessage para poder enviar mensajes a cualquier contacto por ID
    function sendMessageToContact(contactId, value, sendByMe) {
        const contacts_modified = contacts.map(
            (contact) => {
                if (contact.id === Number(contactId)) {
                    const new_message = {
                        content: value,
                        sendByMe: sendByMe,
                        id: contact.messages.length + 1
                    }
                    contact.messages.push(new_message)
                    // Actualizar el mensaje previo
                    contact.lastMessage = value
                }
                return contact
            }
        )
        setContacts(
            contacts_modified
        )
    }

    function deleteAllMessages() {
        const contacts_modified = contacts.map(
            (contact) => {
                if (contact.id === Number(contact_id)) {
                    contact.messages = []
                }

                return contact
            }
        )
        setContacts(
            contacts_modified
        )
    }

    function createContact(name) {
        const new_id = contacts.length > 0
            ? Math.max(...contacts.map(contact => contact.id)) + 1
            : 1

        const formattedUsername = name.toLowerCase().trim().replace(/\s+/g, '_')
        const randomGradients = [
            "linear-gradient(135deg, #5865f2, #7f8c8d)",
            "linear-gradient(135deg, #1abc9c, #2ecc71)",
            "linear-gradient(135deg, #9b59b6, #3498db)",
            "linear-gradient(135deg, #f1c40f, #e67e22)",
            "linear-gradient(135deg, #e74c3c, #95a5a6)"
        ]
        const randomGradient = randomGradients[new_id % randomGradients.length]

        const new_contact = {
            id: new_id,
            name: name,
            lastMessage: "",
            username: formattedUsername,
            customStatus: "¡Disponible!",
            bio: "Este usuario aún no ha escrito una biografía.",
            memberSince: "Hoy",
            bannerColor: randomGradient,
            roles: ["Amigo"],
            messages: []
        }

        setContacts([...contacts, new_contact])

        return new_contact
    }

    /* 
    deleteContactById
    updateContactById
    updateMessageById
    */

    const provider_values = {
        contacts: contacts,
        contact_selected,
        profileContact,
        profileContactId,
        openProfileModal,
        closeProfileModal,
        deleteMessageById,
        createMessage,
        sendMessageToContact,
        deleteAllMessages,
        createContact
    }
    return (
        <ContactContext.Provider value={provider_values}>
            {/* 
            el outlet hace referencia a las subrutas
            */}
            <Outlet />
            <UserProfileModal />
        </ContactContext.Provider>
    )
}


export { ContactContext, ContactContextProvider }