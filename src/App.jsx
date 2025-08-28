import { useEffect, useRef, useState } from "react";
import Items from "./Items";

const App = () => {

  const [input, setInput] = useState("")
  const [todos, setTodos] = useState([])

  const isFirstRender = useRef(true);

  const addTodo = (e) => {
    e.preventDefault();
    if(input.trim()===""){
      alert("Input can't be empty")
      return;
    }

    const newTodo ={
      id:Date.now(),
      data: input
    }
    setTodos([...todos,newTodo]);
    setInput("")
  };

  useEffect(() => {
   const savedTodos = JSON.parse(localStorage.getItem("todos"));
   if(savedTodos) setTodos(savedTodos);
  }, [])
  
 
  useEffect(() => {
    if(isFirstRender.current){
      isFirstRender.current=false;
      return;
    }
    localStorage.setItem("todos",JSON.stringify(todos))

  }, [todos])
  

  const deleteTodo =(id)=> { 
    setTodos(todos.filter(todo=>todo.id != id))
  }

  return (
    <>
    <div className="div">
    <div className="container">
     <form className="input-Container" 
     onSubmit={addTodo}>
      <input 
      value={input}
      type="text"
      placeholder='Add a new task...' 
      onChange={(e)=>setInput(e.target.value)}
      />
      <button>Add</button>
     </form>
    <ul className="items">
      {todos.map((todo) =>(
        <Items  
        key={todo.id} data={todo.data} id={todo.id} deleteTodo={deleteTodo} />
      ))}
        </ul>
    </div>
    </div>
    
    </>
  )
}

export default App
