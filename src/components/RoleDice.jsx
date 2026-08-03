import styled from 'styled-components'


const RoleDice = ({currentDice, roleDice}) => {
    

  return (
    <DiceContainer>
      <div className='Dice'
      onClick={roleDice}
      >
        <img src={`/images/Dice/dice_${currentDice || 1}.png`} alt={`Dice ${currentDice || 1}`} />
      </div>
      <p>Click on dice to roll</p>
    </DiceContainer>
  )
}

export default RoleDice;

const DiceContainer = styled.div`
display: flex;
margin-top: 48px;
flex-direction: column;
align-items: center;
 .Dice {
    cursor: pointer;

}
p {
    font-size: 28px;
}
`;