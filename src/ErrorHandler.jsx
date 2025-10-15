import { useEffect, useState } from "react";

const ErrorHandler = () =>
{
    const [data , setData] = useState(null);
    const [error , setError] = useState(null);
    
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/todos')
        .then(res =>{
            if(!res.ok)
            {
                throw new Error("Error fetching data");
            }
            return res.json();
        }).then(dt => setData(dt[0])).catch(err => setError("Error fetching data"));
    });
     if (error)
     {
        return(
            <>
               Error fetching data
            </>
        )
     }
     if(!data)
     {
        return(
            <>
            
             Loading .... 
            </>
        )
     }

     return(

         <>
              <h1>{data.title}</h1>        
        </>
     )
}
export default ErrorHandler;