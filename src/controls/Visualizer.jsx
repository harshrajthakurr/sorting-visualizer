import React from 'react'
import './Visualizer.css'

const Visualizer = ({array}) => {
  return (
    <div className="array-container">
        {array.map((item,index)=>(
          <div className="bar" key={index} style={{height: `${item}px`}}>
            {item}
          </div>
        ))}
    </div>
  )
}

export default Visualizer