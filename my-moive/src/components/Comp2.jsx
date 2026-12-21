import { useState } from 'react'
import React from 'react'

export default function Comp2() {
  console.log('componet rendered',Math.random());

  let count=10;
//   console.log(useState(100))
let [age ,setAge]=useState(20);
// console.log(typeof setAge);
let [tech,setTech] =useState(['Html','css']);
let[info,setInfo] =useState({name:'tejasvi',age:26});

//state variable
function myfunc(){
    count =11

    setAge(21);
    setAge(age + 2);
    setTech(['Html5','css3'])
    setInfo({name:'tejasvi bandgar' ,age:13})
    setInfo({...info ,age:40})
}
  return (
   <div className='border w-6xl p-3 mx-auto mt-3 mb-3'>
  State Variable
   <hr/>
   <p>{count}</p>
   <p>{age}</p>
   <p>{tech[0]}</p>
   <p>{tech[1]}</p>
   <p>{info.name}</p>
   <p>{info.age}</p>
    <p>
        <button className='border' onClick={myfunc}> Enter</button>
    </p>


   </div>
  )
}
