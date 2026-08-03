import React from 'react'
import TotalScore from './TotalScore'
import NumberSelector from './NumberSelector'
import styled from 'styled-components'
import RoleDice from './RoleDice'
import { useState } from 'react'
import Button from '../Styled/Button'
import { OutlineButton } from '../Styled/Button'
import Rules from './Rules'


const Gameplay = () => {
    const [score, setScore] = useState(0);
    const [ selectedNumber, setSelectedNumber] = useState();
    const [ currentDice, setCurrentDice ] = useState(1);
    const [ error, setError ] = useState("")
    const [ showRules, setShowRules ] = useState(false);

      const generateRandomNumber = (min, max) => {
        return Math.floor(Math.random() * (max - min) + min);
      };

       const roleDice = () => {
        const randomNumber = generateRandomNumber(1,7);
        setCurrentDice((prev) => randomNumber);
        if (!selectedNumber) {
            setError("You have not selected a number yet");
            return;
        };
        
        if (selectedNumber === randomNumber) {
            setScore((prev) => prev + randomNumber);
        } else {
            setScore((prev) => prev - 2);
        }

        setSelectedNumber(undefined);


       };
       const resetGame = () => {
        setScore(0);
       }
  return (
    <MainContainer>
        <div className='top_section'>
      <TotalScore 
      score={score}
      />
      <NumberSelector 
      selectedNumber={selectedNumber}
      setSelectedNumber={setSelectedNumber}
      setError={setError}
      error={error}
      />
        </div>
        <RoleDice 
        currentDice={currentDice}
        roleDice={roleDice}
        />
        <div className='btns'>
            <OutlineButton 
            onClick={resetGame}
            >Reset</OutlineButton>
            <Button 
            onClick={() => setShowRules(!showRules)}
            >
                {showRules ? 'Hide' : 'Show'} Rules
            </Button>
        </div>

        {showRules && <Rules />}
    </MainContainer>
  )
}

export default Gameplay;


const MainContainer = styled.section`

  padding-top: 70px;
 .top_section{
    display: flex;
    margin: 0 auto;
    max-width: 1280px;
    justify-content: space-between;
    align-items: end;
 }
 .btns {
    margin-top: 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 10px;
 }
`;
