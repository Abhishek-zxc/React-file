
import React, { useRef, useState } from 'react';

const RefForm = () => {
  const name = useRef({}); 
  const [set, setRender] = useState(0);

  const handleSubmit = () => {
    // Read the value from input
    
    setRender(set => set + 1); // force re-render to show updated name
  };

  const inputRef = useRef(null);

  return (
    <>
      <input type='text' placeholder='type name' ref={name} />
      <button onClick={handleSubmit}>submit</button>    
      <p>hello, {name.current?.value}</p>
    </>
  )
}

export default RefForm;

// import { useState } from "react";

// const UserList = () => {
//     const [details, setDetails] = useState([]);
//     const [email, setEmail] = useState('');
//     const [ischecked, setChecked] = useState(false);
//     const [errors, setErrors] = useState({});

//     function validateEmail() {
//         const errs = {};
//         if(email.length < 1) errs.email = "Email Required";
//         setErrors({...errors, ...errs});
//         return Object.keys(errs).length === 0;
//     }

//     function handlesubmit(e) {
//         e.preventDefault();
//         if(validateEmail() && ischecked) {
//             setDetails([...details, {email, ischecked}]);
//             setEmail('');
//             setChecked(false);
//             setErrors({});
//         } else if(!ischecked) {
//             setErrors({...errors, terms: "Check Terms"});
//         }
//     }

//     return (
//         <>
//             <div>
//                 <form onSubmit={handlesubmit}>
//                     <input 
//                         type="text" 
//                         placeholder="email" 
//                         value={email} 
//                         onChange={(e)=>setEmail(e.target.value)} 
//                         onBlur={validateEmail}  // ✅ validate on blur
//                     />
//                     {errors.email && <p style={{color: 'red'}}>{errors.email}</p>}

//                     <input 
//                         type="checkbox" 
//                         checked={ischecked} 
//                         onChange={(e)=>setChecked(e.target.checked)} 
//                     />
//                     {errors.terms && <p style={{color: 'red'}}>{errors.terms}</p>}

//                     <button type="submit">Submit</button>
//                 </form>

//                 <ul>
//                     {details.map((d, i) => (
//                         <li key={i}>{d.email} - {d.ischecked ? 'Agreed' : 'Not Agreed'}</li>
//                     ))}
//                 </ul>
//             </div>
//         </>
//     );
// }

// export default UserList;

// import { useState } from "react";

// const UserList = () => {
//     const [details, setDetails] = useState([]);
//     const [email, setEmail] = useState('');
//     const [ischecked, setChecked] = useState(false);
//     const [errors, setErrors] = useState({});

//     function valid() {
//         const errs = {};
//         if(email.length < 1) errs.email = "Email Required";
//         if(!ischecked) errs.terms = "Check Terms";
//         setErrors(errs);
//         return Object.keys(errs).length === 0;
//     }

//     function handlesubmit(e) {
//         e.preventDefault();
//         if(valid()) {
//             setDetails([...details, {email, ischecked}]);
//             setEmail('');
//             setChecked(false);
//         }
//     }

//     return (
//         <>
//             <div>
//                 <form onSubmit={handlesubmit}>
//                     <input type="text" placeholder="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
//                     <input type="checkbox" checked={ischecked} onChange={(e)=>setChecked(e.target.checked)} />
//                     {errors.email && <p style={{color: 'red'}}>{errors.email}</p>}
//                     {errors.terms && <p style={{color: 'red'}}>{errors.terms}</p>}
//                     <button type="submit">Submit</button>
//                 </form>

//                 <ul>
//                     {details.map((d, index) => <li key={index}>{d.email} - {d.ischecked ? 'Agreed' : 'Not Agreed'}</li>)}
//                 </ul>
//             </div>
//         </>
//     );
// }

// export default UserList;


// // import { useState } from "react";

// // const UserList =()=>
// // {

      
// //     const [details ,setDetails] = useState([

// //     ])
// //     const [email ,setEmail] = useState('')
// //     const [ischecked ,setChecked] = useState('false');
// //     const [errors ,setErrors] = useState({});

// //     function valid()
// //     {
// //         const errs={}
// //         if(email.length <1)
// //         {
// //             errs.email = "Email Required"
// //         }
// //         if(ischecked)
// //             {
// //                 errs.terms = "Check Terms";
// //             }
// //        setErrors(...errors , errs);
       
       

// //     }

// // //   const [details ,setDetails] = useState([
// // //     {name : 'bob' , role:'admin' , Status : 'active' },
// // //     {name : 'san' , role:'user' , Status : 'active'},
// // //     {name : 'abi' , role:'admin' , Status : 'inactive'}
  
// // //      ]);
     
// // //       const[name ,setName] = useState('');
// // //       const[role , setRole] = useState('');


// // //   return(

// // //     <>
// // //         <form>
// // //           <div>
// // //               <input type="text" placeholder="name" value={name} onChange={(e)=>e.target.value}/>
// // //               <select>
// // //                 <option value='user'>User</option>
// // //                 <option value='admin'>Admin</option>
// // //               </select>
            
// // //             </div>     
            
// // //        </form> 
// // //     </>
// // //   )
// // function handlesubmit()
// // {
// //     setDetails(...details ,email,ischecked);
// // }

// // return(
// //     <>
// //        <div>
// //           <form onSubmit={handlesubmit}> 
// //           <input type="text" placeholder="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
// //           <input type="checkbox" placeholder="terms" value={ischecked} onChange={(e)=>e.target.checked}/>
// //           {errors.email && <p style={{color : 'red'}}>{errors.email} </p>}
// //           {errors.terms && <p style={{color : 'red'}}> {errors.terms}  </p>}

// //           <button>Submit</button>
// //           </form>

          

// //        </div>
// //     </>
// // )
// // }

// // export default UserList;


// // // const fs = require('fs');
// // // const input = fs.readFileSync(0,"utf-8").trim().split("\s");

// // // value  value 2