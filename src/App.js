//import logo from './platzi.webp';

import React from 'react';
import {useTodos} from './useTodos';
import { TodoList } from './TodoList';
import { TodoItem } from './TodoItem';
import { CreateTodoButton } from './CreateTodoButton';
import {TodosLoading}  from './TodosLoading';
import {TodosError} from  './Todoserror';
import {EmptyTodos} from './EmptyTodos';
import { Modal } from './Modal';
import { TodoForm } from './Todofrom';
import {TodoHeader} from './TodoHader';
import { TodoCounter } from './TodoCounter';
import { TodoSearch } from './TodoSearch';


/* const defaulTodos = [

 {text: 'Cortar cebolla', completed: true},
 {text: 'Tomar el curso de Intro a React.js', completed: false},
 {text: 'Bailar salsa casino', completed: false},
 {text: 'OOOOOhhhh', completed: false},
 {text: 'usar estados derivados', completed: true},


] */

function App ()  {

 const {
    error,
    loading,
    searchedTodos,
    toggleCompleteTodo,
    deleteTodo,
    openModal,
    completedTodos, 
    totalTodos,
    searchValue, 
    setSearchValue,
    setOpemModal,
    addTodo,
  } = useTodos();

return (

 <>


     <TodoHeader>

         <TodoCounter
         totalTodos={totalTodos}
         completedTodos={completedTodos}
         
         
         
         />


         <TodoSearch
         
            searchValue={searchValue}
            setSearchValue={setSearchValue}
                
         
         />




     </TodoHeader>
      
   

      <TodoList>
        {error && <TodosError />}
        {loading && (
          <>
            <TodosLoading />
            <TodosLoading />
            <TodosLoading />
          </>
        )}
        {!loading && !searchedTodos.length && <EmptyTodos />}

        {searchedTodos.map((todo) => (
          <TodoItem
            key={todo.text}
            text={todo.text}
            completed={todo.completed}
            onComplete={() => toggleCompleteTodo(todo.text)}
            onDelete={() => deleteTodo(todo.text)}
          />
        ))}
      </TodoList>

      <CreateTodoButton setOpemModal={setOpemModal} />

        {openModal  && (



             <Modal>

               <TodoForm addTodo={addTodo} setOpemModal={setOpemModal}/>
              

             </Modal>

        )}




      
    </>
  );


}

export default App;



/*      <div className="App">
      <TodoCounter completed={10} total={25} />
      <TodoSearch />
      <TodoList>

      <TodoItem />
      <TodoItem />
      <TodoItem />


      </TodoList>

      <CreateTodoButton />
     
    </div>*/