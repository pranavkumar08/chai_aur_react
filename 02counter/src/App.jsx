import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  let [counter, setcounter]= useState(15)
  const addValue=()=>{
    console.log("clicked",counter)
    setcounter(counter+1)
  }
  const removeValue=()=>{
    setcounter(counter-1)
    console.log("clicked",counter)
  }
  return (
   <>
   <h1>chai aur react</h1>
   <h2>counter value {counter}</h2>
   <button onClick={addValue}>Add value{counter}</button>
   <br/>
   <button onClick={removeValue}>remove value{counter}</button>

   </>
  )
}

export default App
