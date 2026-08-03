 import styled from 'styled-components';
 
 
 export const Button = styled.button`
  display: flex;
  padding: 10px 18px;
  justify-content: center;
  color: white;
  background: #000000;
  border-radius: 5px;
  min-width: 220px;
  border: none;
  font-size: 16px;
  border: 1px solid transparent;
  transition: 0.4s background ease-in-out;
  cursor: pointer;

&:hover {
  background:  #fefdfd;
  border: 1px solid #191818;
  color: #191818;
  transition: 0.3s background ease-in-out
}`

export const OutlineButton = styled(Button)`
  background-color: white;
  border: 1px solid #000;
  color: #000;
&:hover {
  background:  #191818;
  border: 1px solid transparent;
  color: white;
  transition: 0.3s background ease-in-out
}`;
export default Button;