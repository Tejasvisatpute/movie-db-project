import React, { useEffect, useState } from 'react'

export default function Comp10() {

    console.log('comp rendered', Math.random());

    const[count,setCount] =useState(0);
    useEffect(()=>{
        console.log('use effect called','comp9',count,Math.random());
    },[]);
  return (
    <div className='border w-6xl p-3 mx-auto mt-3 mb-3'>
        Use Effect -comp 10
        <hr/>
        <div>{count}</div>
        <button className='border' onClick={()=>{setCount(count+1)}}>UPDATE</button>
   </div>
  )
}

