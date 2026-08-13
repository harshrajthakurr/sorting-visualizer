import React from 'react'
import { useState } from 'react'
import Visualizer from './controls/Visualizer.jsx'
import Control from './controls/Control.jsx'
import './App.css'

const App = () => {
  const [array,setarray]=useState([100,20,30,40,50,60,70,80,90,100]);
  const handlenewarraygenerate=()=>{
    const newArray = Array.from({ length: 20 }, () => Math.floor(Math.random() * 300));
    setarray(newArray);
  }
  return (
    <div>
      <Control handlenewarraygenerate={handlenewarraygenerate} />
      <Visualizer array={array} />
    </div>
  )
}

export default App