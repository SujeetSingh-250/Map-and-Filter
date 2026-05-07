import React from 'react'

const Map8 = () => {
    const numbers = [1, 2, 3, 4, 5];

    const newNum =  numbers.map( (num) => num%2 === 0 )
    // console.log(newNum);
    

  return <div>
        {numbers.map((num, index) => (
            <div key={index}>
            {/* <p>{`Number ${num} is ${newNum[index] ? 'True' : 'False'}`}</p> */}
            <p>{newNum[index] ? 'True' : 'False'}</p>
    </div>
  ))}
</div>
}

export default Map8


