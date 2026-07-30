// Estado (online/idle/dnd) de cada contacto, por id.
// Un solo lugar para esto: así el puntito de estado se ve
// igual en el sidebar de chats y en la pantalla de Amigos.
export const contact_status = {
    1: "online", // Juan Pérez
    2: "idle",   // María Gómez
    3: "dnd",    // Carlos Ruiz
    4: "online", // Lucía Fernández
}

export function getContactStatus(contact_id) {
    return contact_status[contact_id] || "online"
}
