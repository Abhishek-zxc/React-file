// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// import Home from "./Home";

// import About from "./About";

// import { useNavigate } from "react-router-dom";

// import Todos from "./Todos";
// //import ErrorHandler from "./ErrorHandler";
// import SignupForm from "./SignupForm";
// function App() {

//   // const navigate = useNavigate();

//   // function gotohome() {
//   //   navigate('/');
//   // }
//   // function gotoabout() {
//   //   navigate('/About');
//   // }

//   return (
//     //   <>

//     //     <button onClick={gotohome}  > Go Home </button>
//     //     <button onClick={gotoabout}> About </button>

//     //     <Routes>
//     //       <Route path="/" element={<Home/>}/>
//     //       <Route path="/About" element={<About/>}/>



//     //     </Routes>
//     //   </>

//     //  <Todos/>
//     // <ErrorHandler />
//      <SignupForm/>
//   );
// }

// export default App;


// // <div className="App">
// //   <header className="App-header">
// //     <img src={logo} className="App-logo" alt="logo" />
// //     <p>
// //       Edit <code>src/App.js</code> and save to reload.
// //     </p>
// //     <a
// //       className="App-link"
// //       href="https://reactjs.org"
// //       target="_blank"
// //       rel="noopener noreferrer"
// //     >
// //       Learn React
// //     </a>
// //   </header>
// // </div>


// // step 1: create context and use context -> import
// // step 2: export const usercontext = createContext();
// // step 3: create a object in main function   const user = {name : JohnDoe}
// // step 4: wrap the return with <usercontext.Provider value={user}> </usercontext.Provider>
// // step 5: import useContext and usercontext in child component (name -> DisplayUsers.js)
// // step 6: const user = useContext(usercontext); and use it 

// //-------------------------
// /*

// step 1 :create a theme context using createContext
// step 2 : wrap child component with ThemeContext.Provider
// step 3 : pass the value to provider {theme :  'Dark'}
// step 4 : in child use context to present theme dark*/


// //   //   <div>

// //   //     {/* <button onClick={changeCount}> increment </button>
// //   //     count: {counttext} */}

// //   //     <T_C.Provider value={Theme}>
// //   //       <ThemeChanger />
// //   //     </T_C.Provider>
// //   //   </div>

// //   <>
// //     {/* <button onClick={increment}></button> */}
// //     {/* <button onClick={toggle}> Toggle</button>
// //     <h1> {value ? "True" : "False"} </h1> */}

// //     {/* <button onClick={() => increment()}> increment </button>
// //     <button onClick={() => decrement()}> decrement </button> */}

// //     <Routes>
// //       <Route path='/' element={<h1> Home Page </h1>}></Route>
// //       <Route path='/Home' element={<h1> Home </h1>}></Route>
// //       <Route path='/about' element={<h1> About Page</h1>}></Route>

// //     </Routes>
// //   </>

// // import logo from './logo.svg';
// // //import './App.css';
// // import { useState } from 'react';
// // import { createContext, useContext } from 'react';
// // import DisplayUsers from './DisplayUsers';
// // import ThemeChanger from './ThemeChanger';
// // //import useCounter from './useCounter';
// // import useToggle from './useToggle';
// // // export const usercontext = createContext();
// // // export const T_C = createContext();
// // import useCounterReducer from './useCounterReducer';
// // import Home from './Home';
// // import About from './About';
// // import { Routes, Route } from 'react-router-dom';


// // // // const [counttext, updatedCount] = useState(0);
// // // // const user = {
// // // //   name: 'John Doe'
// // // // }


// // // // function changeCount() {

// // // //   updatedCount(counttext + 1);

// // // // }

// // // const Theme = {
// // //   mode: 'Dark'
// // // }
// // //const { increment } = useCounter(0)
// // const { toggle, value } = useToggle(false)
// // const { count, increment, decrement } = useCounterReducer(0);
// import React from 'react';
// import SignupForm from './SignupForm';
import UserList from "./UserList";

function App() {
  // const handleSignup = (formData) => {
  //   console.log('Form submitted successfully:', formData);
  // };

  return (
    <div >
      {/* <h2>Signup Form</h2>
      <SignupForm onSubmit={handleSignup} /> */}
      <UserList/>
    </div>
  );
}

export default App;

