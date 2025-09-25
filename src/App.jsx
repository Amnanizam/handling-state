import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [message, setMessage] = useState("Hello World")

  const changeMessage=()=>{
        setMessage(prev=>prev==="Hello World" ? "Goodbye World":"Hello World")
  }

  return (
    <>
      <div 
      className='min-h-screen bg-purple-300 flex flex-col items-center justify-center'>
        <h1 className='font-extrabold'>{message}</h1>
        <button 
        className='rounded-3xl bg-red-400 font-bold cursor-pointer px-2 py-2 hover:bg-red-500' 
        onClick={changeMessage}>Change Greeting</button>
      </div>
    </>
  )
}

export default App
