import { useState, useCallback, useEffect, useRef} from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [isNumberAllowed, setNumber] = useState(false);
  const [isCharAllowed, setChar] = useState(false);
  const [password, setPassword] = useState(' ');

  const passwordRef = useRef();

  const generatePassword = useCallback(() => {
    // we will generate the password in this "pass" and then store into password 
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(isNumberAllowed){
      str += "0123456789"
    }

    if(isCharAllowed){
      str += "~!@#$%^&*()_"
    }

    //we will have a loop which will run for the "length" times and we will generate random number for index and pick the charcater at that index
    for(let i=0; i<length; i++){
      //generate random index
      const index = Math.floor(Math.random() * (str.length))
      pass += str.charAt(index)
    }
    setPassword(pass);

  }, [length, isNumberAllowed, isCharAllowed])

  useEffect(generatePassword, [length, isNumberAllowed, isCharAllowed]);

  const copyToClipboard = () => {
    window.navigator.clipboard.writeText(password);
    passwordRef.current.select();
  }

  return (
    <>
      <div className='w-screen h-screen flex justify-center items-center bg-gray-400'>
          
          <div className='bg-blue-400 w-max h-35 p-3 rounded-2xl flex flex-col gap-4'>
          <h1 className='text-center text-orange-800'>Password Generator</h1>
          <div className='flex w-full'>
            <input 
              type="text"
              value={password}
              className='bg-white rounded-sm focus:outline-none px-2 w-full'
              readOnly
              ref={passwordRef}
             />
            <button 
              className='bg-blue-600 rounded-sm text-white px-2 py-1 cursor-pointer'
              onClick={copyToClipboard}
              >copy</button>
          </div>
          <div className='flex gap-2'>
            <input 
              type="range" 
              name="" 
              id="length"  
              value={length} 
              min={8}
              max={20}
              className='cursor-pointer'
              onChange={(e) => setLength(e.target.value)}
            />
            <label htmlFor="length">Length : {length}</label>
            <input 
              type="checkbox" 
              name="" 
              id="numbers" 
              checked={isNumberAllowed}
              onChange={(e) => setNumber(e.target.checked)}
              className='cursor-pointer'/>
            <label htmlFor="numbers">Numbers</label>
            <input 
              type="checkbox" 
              name="" id="special-characters" 
              className='cursor-pointer'
              checked={isCharAllowed}
              onChange={(e) => setChar(e.target.checked)}
              />
            <label htmlFor="special-characters">Characters</label>
          </div>
      </div>
      </div>
    </>
  )
}

export default App
