import React from 'react'

const Map3 = () => {
    const num = [1,2,3,4]
  return (
    <div>
      {num.map(function(elem){
        
        return (elem*elem + ',')
    })}  
    </div>
  )
}

export default Map3
