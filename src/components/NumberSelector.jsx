import React from 'react';
import styled from "styled-components";
import { useState } from 'react';
const NumberSelector = ({setError, error, selectedNumber, setSelectedNumber}) => {
const arrNumber = [1, 2, 3, 4, 5, 6];

  const numberSelectorHandler = (value) =>{

    setSelectedNumber(value)
    setError("")
  }
  
  
    return (
        <NumberSelectorContainer>
            <p className='error'>{error}</p>
    <div className='Flex'>
        {arrNumber.map((value, i) => (
          <Box 
          $isSelected={selectedNumber === value}
          key={i}
          onClick={() => numberSelectorHandler(value)}
          >{value}
          </Box>
        ))}
    </div>
    <p>Select Number</p>
    </NumberSelectorContainer>
  )
}

export default NumberSelector;

const NumberSelectorContainer = styled.div`
    
    display: flex;
    flex-direction: column;
    align-items: end;

    .error {
        color: red;
    }
    
    .Flex{
        display: flex;
        gap: 24px;
    }
    p {
        font-size: 24px;
        font-weight: 700px;
    }`;
const Box = styled.div`
   height: 72px;
   width: 72px;
   border: 1px solid #000;
   display: grid;
   place-items: center;
   font-size: 24px;
   font-weight: 700;
   background-color: ${props => props.$isSelected ? '#000' : '#fff'};
   color: ${props => props.$isSelected ? '#fff' : '#000'};
`;