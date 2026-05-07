import React from 'react'

const Map9 = () => {
    const words = ["apple", "banana", "cherry"];
    let newStr = words.map( (string) => string.charAt(0).toUpperCase() + string.slice(1))
    // console.log(newStr);
    
    
  return (
    <div>
      {newStr.map(function(elem){
        return <div>
            <p>{elem}</p>
        </div>
      })}
    </div>
  )
}

export default Map9
