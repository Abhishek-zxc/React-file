import { useState,useEffect } from "react";

const Todos =()=>
{
   const [todo , settodo] = useState(null);


   useEffect(()=>
{
     fetch('https://jsonplaceholder.typicode.com/todos').then(response => response.json()).then(data => settodo(data[0]));

},[])

if(!todo)
    return (
    
    <>
       <h1>Loading....</h1>
    </>
)

    return(
        <>
           <p> {todo.title} </p>
           <p>Completed: {todo.completed.toString()}</p>
        </>
    )
}

export default Todos;
