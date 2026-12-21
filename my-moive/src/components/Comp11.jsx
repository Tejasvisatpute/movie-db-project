import { useEffect, useState } from 'react'

export default function Comp11() {

    // console.log('comp rendered', Math.random());

    const[count,setCount] =useState(0);
    const[name,setName] =useState('Tejasvi');
    const[age,setAge] =useState(20);


    useEffect(()=>{
        console.log('use effect called','comp11',count,Math.random());
    },[age,name]);
  return (
    <div className='border w-6xl p-3 mx-auto mt-3 mb-3'>
        Use Effect -comp 11
        <hr/>
        <div>COUNT : {count}</div>
        <button className='border' onClick={()=>{setCount(count+1)}}>UPDATE</button>
         <div>AGE : {age}</div>
        <button className='border' onClick={()=>{setAge(age+2)}}>UPDATE</button>
         <div>NAME : {name}</div>
        <button className='border' onClick={()=>{setName('sanket')}}>UPDATE</button>
   </div>
  )
}

