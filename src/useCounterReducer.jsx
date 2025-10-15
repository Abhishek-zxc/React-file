// import { useReducer } from "react";


// function reducer(state, action) {
//     switch (action.type) {
//         case 'increment':
//             return { count: state.count + 1 };
//         case 'decrement':
//             return { count: state.count - 1 };

//         default:
//             return state;
//     }
// }
// const useCounterReducer = () => {
//     const [state, dispatch] = useReducer(reducer, { count: 0 });
//     const increment = () => {
//         dispatch({ type: 'increment' })
//     }
//     const decrement = () => {
//         dispatch({ type: 'decrement' })
//     }
           
//     return { count: state.count, increment, decrement }
// }
// export default useCounterReducer