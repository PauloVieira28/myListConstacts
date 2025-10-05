import { useDispatch } from "react-redux"
import { removeContact, updateContact } from "../../redux/contactSlice"
import { useState } from "react"
import { Button, Item } from "./styles"

interface Props {
  contact: { id: string; name: string; email: string; phone: string }
}

export default function ContactItem({ contact }: Props) {
  const dispatch = useDispatch()

  const [isEditing, setIsEditing] = useState(false)
  const [newName, setNewName] = useState(contact.name)
  const [newEmail, setNewEmail] = useState(contact.email)
  const [newPhone, setNewPhone] = useState(contact.phone)

  const [emailError, setEmailError] = useState("")
  const [phoneError, setPhoneError] = useState("")

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const validatePhone = (phone: string) => {
    const digits = phone.replace(/\D/g, "")
    if (digits.length < 10) return "Telefone inválido! Mínimo: 10 números"
    if (digits.length > 11) return "Telefone inválido! Máximo: 11 números"
    return ""
  }

  const handleEmailChange = (value: string) => {
    setNewEmail(value)
    setEmailError(isValidEmail(value) ? "" : "Email inválido!")
  }

  const handlePhoneChange = (value: string) => {
    setNewPhone(value)
    setPhoneError(validatePhone(value))
  }

  const handleSave = () => {
    if (!isValidEmail(newEmail) || phoneError || !newName.trim()) return

    dispatch(
      updateContact({
        id: contact.id,
        name: newName,
        email: newEmail,
        phone: newPhone,
      }),
    )

    setIsEditing(false)
  }

  return (
    <Item>
      {isEditing ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Nome"
          />
          <input
            value={newEmail}
            onChange={(e) => handleEmailChange(e.target.value)}
            placeholder="Email"
          />
          {emailError && (
            <span style={{ color: "red", fontSize: "0.8em" }}>
              {emailError}
            </span>
          )}
          <input
            value={newPhone}
            onChange={(e) => handlePhoneChange(e.target.value)}
            placeholder="Telefone"
          />
          {phoneError && (
            <span style={{ color: "red", fontSize: "0.8em" }}>
              {phoneError}
            </span>
          )}
          <Button
            onClick={handleSave}
            disabled={!!emailError || !!phoneError || !newName.trim()}
          >
            Salvar
          </Button>
        </div>
      ) : (
        <>
          <span>
            {contact.name} - {contact.email} - {contact.phone}
          </span>
          <div>
            <Button onClick={() => setIsEditing(true)}>Editar</Button>
            <Button onClick={() => dispatch(removeContact(contact.id))}>
              Remover
            </Button>
          </div>
        </>
      )}
    </Item>
  )
}
