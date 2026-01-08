import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Compnents/Navbar'
import Model from './Compnents/Model'
import Footer from './Compnents/Footer'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Model/>
      <Footer/>
    </>
  )
}


export default App
