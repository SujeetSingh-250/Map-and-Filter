import React from 'react'

const Map1 = () => {
    const arr = [2,4,6,8]
  return (
    <div>
       {arr.map(function(elem){

        return (elem * 3 + ' ')
       })}      
    </div>
  )
}

export default Map1
