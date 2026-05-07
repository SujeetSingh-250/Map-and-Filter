import React from 'react'

const Map4 = () => {
    const names = ['John','Mike','Sam']
  return (
    <div>
      {names.map(function(elem){

        return ('Mr'+' ' + elem +' ' )
      })}
    </div>
  )
}

export default Map4
