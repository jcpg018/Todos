
import React from 'react';
import './createTodoButton.css';


function CreateTodoButton({setOpemModal}) {

   


    const onClickButton = () => {

       setOpemModal((prevState) => !prevState);
    }

return (
  
    <button className='CreateTodoButton' onClick={onClickButton}>+</button>

);

};

export { CreateTodoButton };