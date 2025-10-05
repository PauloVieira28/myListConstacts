import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface Contact {
  id: string
  name: string
  email: string
  phone: string
}

interface ContactsState {
  list: Contact[]
}

const initialState: ContactsState = {
  list: [],
}

// Validação
const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
const isValidPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "")
  return digits.length === 10 || digits.length === 11
}

const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {
    addContact: (state, action: PayloadAction<Contact>) => {
      if (!isValidEmail(action.payload.email)) return
      if (!isValidPhone(action.payload.phone)) return
      state.list.push(action.payload)
    },
    updateContact: (state, action: PayloadAction<Contact>) => {
      if (!isValidEmail(action.payload.email)) return
      if (!isValidPhone(action.payload.phone)) return
      const index = state.list.findIndex((c) => c.id === action.payload.id)
      if (index !== -1) state.list[index] = action.payload
    },
    removeContact: (state, action: PayloadAction<string>) => {
      state.list = state.list.filter((c) => c.id !== action.payload)
    },
  },
})

export const { addContact, updateContact, removeContact } =
  contactsSlice.actions
export default contactsSlice.reducer
