import React from 'react'

const Map6 = () => {
    const numbers = [1, 2, 3, 4];

  return (
    <div>
      {numbers.map(function(elem){

        return  <div key={elem}>
            <p>{elem.toString()}</p>
          </div>
      })}
    </div>
  )
}

export default Map6

