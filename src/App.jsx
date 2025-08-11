import { useState,useCallback,useEffect,useRef} from 'react'

import './App.css'

function App() {
  const [length,setLength] = useState(8);
  const [numberAllowed,setNumberAllowed] = useState(false);
  const [characterAllowed,setCharacterAllowed] = useState(false);
  const [password,setPassword] = useState('');

  //use ref ke liye variable bnnana padta hai
  const passwordRef= useRef(null)


  const passwordGenerator = useCallback(()=>{
    let password=""
    let string="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) string += "0123456789"
    if(characterAllowed) string += "!@#$%^&*()_+[]{}|"

    for(let i=1;i<=length;i++){
      let char=Math.floor(Math.random()*string.length+1)
      password = password + string.charAt(char)
    }
    setPassword(password);

  },[length,numberAllowed,characterAllowed,setPassword])

  const copypasswordtoclip = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password)
  },[password])

  
useEffect(()=>{passwordGenerator();},[length,numberAllowed,characterAllowed,passwordGenerator])
  return (
    
    <>
  <div className='w-full max-w-md mx-auto bg-gray-800 p-6 rounded-lg shadow-md mt-10'>
    <h1 className='text-2xl font-bold text-orange-400 mb-4'>Password Generator</h1>
    <div className='flex items-center shadow rounded-lg overflow-hidden mb-4 bg-gray-700'>
      <input
        type="text"
        value={password}
        className="outline-none w-full py-2 px-3 text-orange-400 bg-gray-700 text-white"
        placeholder='password'
        readOnly
        ref={passwordRef}
      />
      <button onClick={copypasswordtoclip} className='outline-none bg-blue-700  text-white  px-3 py-2 shrink-0'>Copy</button>
    </div>
    <div className='flex text-sm gap-x-2'>
      <div className="flex items-center  gap-x-1">
        <input
        type="range"
        min={6}
        max={20}
        value={length}
        className="cursor-pointer text-white "
        onChange={(e)=>{setLength(e.target.value)}}/>
        <label className='text-white'> Length: {length}</label>
      </div>
      <div  className='flex items-center gap-x-1'>
        <input
          type="checkbox"
          defaultChecked={numberAllowed}
          id="numberInput"
          onChange={() => {
            setNumberAllowed(!numberAllowed);
          }}
          />
          <label htmlFor="numberInput" className='text-white'>Numbers</label>

          <input
          type="checkbox"
          defaultChecked={characterAllowed}
          id="characterInput"
          onChange={() => {
            setCharacterAllowed(!characterAllowed);
          }}
          />
          <label htmlFor="characterInput" className='text-white'>character</label>




      </div>

    </div>

    {/* Additional controls like range, checkboxes, and button here */}
  </div>
</>

  )
}

export default App
