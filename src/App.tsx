import ContactForm from "./components/ContactForm"
import ContactList from "./components/ContactList"
import styled from "styled-components"

const Container = styled.div`
  max-width: 600px;
  margin: 40px auto;
  padding: 20px;
  background: #dbeb90;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  font-family: "Oswald", sans-serif;
`

const Header = styled.h1`
  text-align: center;
  color: #333;
`

export default function App() {
  return (
    <Container>
      <Header>Lista de Contatos</Header>
      <ContactForm />
      <ContactList />
    </Container>
  )
}
