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
  margin-left: 10px;
  border: none;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;

  &:nth-child(1) {
    background: #ffa500;
    color: white;
  }
  &:nth-child(2) {
    background: #ff4040;
    color: white;
  }
`
