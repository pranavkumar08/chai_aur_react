import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Card1 from "./card";

function App() {
  const [count, setCount] = useState(0)
  let myObj={
    username:"hitesh",
    age:"21"
  }

  return (
   <>

   <h1 className="bg-green-400 text-black p-4 rounded-xl">tailwind test</h1>
   <div className="flex justify-center mt-10">
    <Card1 username="chaiaurcode" btnText="click me "/>
    <Card1 username ="hitesh" btnText="visit me "/>
   </div>
  
   </>
  )
}

export default App
