import { useSelector } from "react-redux"
import type { RootState } from "../../redux/store"
import ContactItem from "../ContactItem"

export default function ContactList() {
  const contacts = useSelector((state: RootState) => state.contacts.list)

  return (
    <div>
      {contacts.length === 0 ? (
        <p>Nenhum contato adicionado.</p>
      ) : (
        contacts.map((contact) => (
          <ContactItem key={contact.id} contact={contact} />
        ))
      )}
    </div>
  )
}
