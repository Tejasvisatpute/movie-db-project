import React, { useEffect } from 'react'

export default function Comp12() {
    useEffect(()=>{
        console.log('use effect called ', 'comp12');

return ()=>{
    console.log('function with return called')
}
},[])
  return (
     <div className='border w-6xl p-3 mx-auto mt-3 mb-3'>
        Use Effect -comp 11
        <hr/>
        
        </div>
  )
}
