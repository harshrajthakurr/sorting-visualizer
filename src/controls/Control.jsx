import React from 'react'

const Control = ({handlenewarraygenerate}) => {
  return (
    <div className="controls-container">
        <button className="neu-button" onClick={handlenewarraygenerate}>
          Generate New Array
        </button>
    </div>
  )
}

export default Control