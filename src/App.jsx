import { useState } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [isNumberAllowed, setNumber] = useState(true);
  const [isCharAllowed, setChar] = useState(false);
  const [password, setPassword] = useState(' ');

  return (
    <>
      <div className='w-screen h-screen flex justify-center items-center bg-gray-400'>
          
          <div className='bg-blue-400 w-max h-35 p-3 rounded-2xl flex flex-col gap-4'>
          <h1 className='text-center text-orange-800'>Password Generator</h1>
          <div className='flex'>
            <input 
              type="text"
              value={password}
              className='bg-white rounded-sm flex-grow focus:outline-none px-2'
              readOnly
             />
            <button 
              className='bg-blue-600 rounded-sm text-white px-2 py-1 cursor-pointer flex-none'
             >copy</button>
          </div>
          <div className='flex gap-2'>
            <input 
              type="range" 
              name="" id=""  
              value={length} 
              min={8}
              max={20}
              className='cursor-pointer'
              onChange={(e) => setLength(e.target.value)}/>
            <label htmlFor="">Length : {length}</label>
            <input 
              type="checkbox" 
              name="" id="" 
              
              className='cursor-pointer'/>
            <label htmlFor="">Numbers</label>
            <input type="checkbox" name="" id="" className='cursor-pointer'/>
            <label htmlFor="">Characters</label>
          </div>
      </div>
      </div>
    </>
  )
}

export default App
