import React from 'react'
import styled from "styled-components";
import { Button } from "../Styled/Button";
import { OutlineButton } from "../Styled/Button";


const StartGame = ({ toggle }) => {
  return (
    <Container>
      <div><img src="/images/dices.png" alt="dices" /></div>
      <div>
        <Content>Dice Game</Content>
        <Button onClick={toggle}>Play Now</Button>
      </div>
    </Container>
  )
}

export default StartGame;

const Container = styled.div`
  max-width: 1180px;
  align-items: center;
  display: flex;
  border-radius: 10px;
  margin: 0 auto;
  height: 100vh;
`;

const Content = styled.h1`
  font-size: 96px;
  white-space: nowrap;
`;


