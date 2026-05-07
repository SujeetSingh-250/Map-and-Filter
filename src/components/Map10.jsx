import React from 'react'

const Map10 = () => {
    const celsiusTemps = [0, 20, 30, 40];
    
    const newArr = celsiusTemps.map(celsius => (celsius * 9/5) + 32)
  return (
    <div>
        {newArr.map(function(elem){
          
          return elem +' '
        })}
    </div>
  )
}

export default Map10
