import { useState } from "react"
import { useDispatch } from "react-redux"
import { addContact } from "../../redux/contactSlice"
import { v4 as uuidv4 } from "uuid"
import { Button, FormContainer } from "./styles"

export default function ContactForm() {
  const dispatch = useDispatch()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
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
    setEmail(value)
    setEmailError(isValidEmail(value) ? "" : "Email inválido!")
  }

  const handlePhoneChange = (value: string) => {
    setPhone(value)
    setPhoneError(validatePhone(value))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || emailError || phoneError) return

    dispatch(addContact({ id: uuidv4(), name, email, phone }))
    setName("")
    setEmail("")
    setPhone("")
    setEmailError("")
    setPhoneError("")
  }

  const canSubmit = name.trim() !== "" && emailError === "" && phoneError === ""

  return (
    <FormContainer onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nome"
      />
      <input
        value={email}
        onChange={(e) => handleEmailChange(e.target.value)}
        placeholder="Email"
      />
      {emailError && (
        <span style={{ color: "red", fontSize: "0.8em" }}>{emailError}</span>
      )}
      <input
        value={phone}
        onChange={(e) => handlePhoneChange(e.target.value)}
        placeholder="Telefone"
      />
      {phoneError && (
        <span style={{ color: "red", fontSize: "0.8em" }}>{phoneError}</span>
      )}
      <Button type="submit" disabled={!canSubmit}>
        Adicionar Contato
      </Button>
    </FormContainer>
  )
}
