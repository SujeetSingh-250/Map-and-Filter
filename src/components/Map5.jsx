import React from 'react'

const Map5 = () => {

  const students = [
    { name: "Alice", marks: 80 },
    { name: "Bob", marks: 75 },
  ];
  

  return (
    <div>
      {students.map(function(student){

        return <div>
             <p>student:{student.name}, {student.marks + 5}</p>
             {/* <p>Marks:{student.marks + 5}</p> */}
        </div>
      })}
    </div>
  )
}

export default Map5

