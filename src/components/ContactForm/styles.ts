import styled from "styled-components"

export const Item = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 10px;
  background: white;
  border-radius: 8px;
  margin-bottom: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
`

export const Button = styled.button`
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  background-color: #050f19ff;
  color: white;

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 15px;
  background: #e89a0aff;
  border-radius: 8px;
  margin-bottom: 20px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);

  input {
    padding: 8px 10px;
    border-radius: 6px;
    border: 1px solid #ccc;
    font-size: 1em;
    outline: none; /* remove o foco padrão azul */
    transition:
      border 0.2s,
      box-shadow 0.2s;
    &:focus {
      border: 2px solid #000; /* borda preta mais grossa */
      box-shadow: 0 0 2px #000; /* sombra leve preta */
    }
  }

  span {
    font-size: 0.8em;
    color: red;
  }
`
