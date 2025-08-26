import React, { useState } from 'react'
// import { useState } from 'react';
import "./App.css";

function App() {

  const[count, setCount] = useState(0);
  // Here, you're creating a state variable called count.

  // setCount is the function used to update count.

  // useState(0) means the initial value of count is 0.

  // Initially, count = 0.

  // Later when you click buttons, setCount will change its value.

  function decreaseHandler() {
    setCount(count-1);
  }

  function increaseHandler() {
    setCount(count+1);
  }

  function resetHandler() {
    setCount(0);
  }

  // decreaseHandler(): Subtracts 1 from count.

  // increaseHandler(): Adds 1 to count.

  // resetHandler(): Resets count back to 0.

  return(

    <div className='w-[100vw] h-[100vh] flex justify-center items-center bg-[#344151] flex-col gap-10'>

      <div className='text-[#0398d4] font-medium text-2xl'>Increment && Decrement</div>

      <div className='bg-white flex justify-center gap-12 py-3 rounded-sm text-[25px] text-[#344151]'>

        <button onClick={decreaseHandler} className='border-r-2 text-center w-20 border-[#bfbfbf] text-5xl'>-</button>

        <div className='font-bold gap-12 text-5xl'>{count}</div> 
        
        {/* Displays the current value of count. */}

        <button onClick={increaseHandler} className='border-l-2 text-center w-20 border-[#bfbfbf] text-5xl'>+</button>

      </div>

      <button onClick={resetHandler} className='bg-[#0398d4] text-white px-5 py-2 rounded-sm text-lg capitalize'>Reset</button>

    </div>

  );
}

export default App
