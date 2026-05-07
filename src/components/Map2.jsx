import React from 'react'

const Map2 = () => {
    const words = ['hello','world','javascript']
    
    return (
    <div>
       {words.map(function(elem){
          return <p key={elem}>{elem.toUpperCase()}</p>
       })}
    </div>
  )
}

export default Map2
