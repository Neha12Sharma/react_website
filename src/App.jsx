// raf:- for structure

// **
// import { useState } from "react"
// export default function App() {
//   const [counter,setCounter] = useState(0)
//   return (
//     <>

//     <div>
//       <h1>{counter}</h1>
//       <button className="p-3 m-3 bg-green-400" onClick={()=>setCounter(counter+1)}>increase</button>
//       <button className="p-3 m-3 bg-red-400" onClick={()=>setCounter(counter-1)}>decrease</button>
//     </div>

//     </>
//   )
// }

// **
// import React, { useState } from 'react'

// const App = () => {
//   const [color,setColor]=useState('true');
//   return (
//     <div style={{

    
//       background:color,
//     }}>
//       <h1 className='text-3xl'>My fav color is ${color? 'red':'blue'}</h1>
//       <button className='p-3 m-3 bg-blue-400' onClick={()=>setColor(!color)}>change</button>
//     </div>
//   )
// }

// export default App

// **
// import React, { useState } from 'react'

// const App = () => {
//   const [color,setColor]=useState(true);
//   return (
//     <div style={{
//       backgroundColor: color,
//       height:'100vh',
//       width:'100vw`+-'
//     }}>  
//        <h1 className='text-3xl'>Colour Picker</h1>
//        <button className='p-3 m-3 bg-green-400' onClick={()=>setColor("green")}>change</button>
//        <button className='p-3 m-3 bg-blue-400' onClick={()=>setColor("blue")}>change</button>
//        <button className='p-3 m-3 bg-yellow-400' onClick={()=>setColor("yellow")}>change</button>
//        <button className='p-3 m-3 bg-orange-400' onClick={()=>setColor("orange")}>change</button>
//        <button className='p-3 m-3 bg-red-400' onClick={()=>setColor("red")}>change</button>
//        <button className='p-3 m-3 bg-gray-400' onClick={()=>setColor("gray")}>change</button>
//        <button className='p-3 m-3 bg-purple-400' onClick={()=>setColor("purple")}>change</button>
//        <button className='p-3 m-3 bg-pink-400' onClick={()=>setColor("pink")}>change</button>
//     </div>
    
//   )
// }

// export default App

// // **
// import React, { useState, useEffect } from 'react';

// const App = () => {
//   const [data, setData] = useState([]);
//   const [text, setText] = useState('');

//   const getData = async () => {
//     try {
//       const response = await fetch('https://fakestoreapi.in/api/products');
//       const res = await response.json();
//       console.log(res, "=========== res ===========");
//       setData(res.products);
//     } catch (error) {
//       console.log(error.message);
//     }
//   };

//   useEffect(() => {
//     getData();
//   }, []);

//   const filteredProducts = data.filter((each) =>
//     each.title.toLowerCase().includes(text.toLowerCase())
//   );

//   return (
//     <div className="p-5">
//       <input
//         className="border-2 border-red-600 p-3 rounded-md"
//         type="text"
//         placeholder="Search product..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />

//       {filteredProducts.map((each) => (
//         <p key={each.id}>{each.title}</p>
//       ))}
//     </div>
//   );
// };

// export default App;

// **
import React from 'react'
import { useState, useEffect } from "react"

const App = () => {
  const [items, setItems] = React.useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let intervalId;
    if (isRunning) {
      intervalId = setInterval(() => {
        setItems((prev) => prev + 1);
      }, 1000);
    }
  }, []);

  const startAndStop = () => {
    setIsRunning(!isRunning);
  };

  const resetInterval = () => {
    setIsRunning(false);
    setItems(0);
  };
  const formatTime = (time)  =>{
    const hours = Math.floor(time / 3600000);
     const minutes = Math.floor((time % 360000)/6000);
      const seconds = Math.floor((time % 6000)/1000);
      return `${hours.toString().padStart(2,'0')}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`; 

  }
  return (
    <>

    <div>

       <button>Reset</button>
       <button>{isRunning ? "stop" : "start"}</button>
    </div>
    </>
  );
};

export default App