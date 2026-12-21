import React from 'react'
import { useState } from 'react'

export default function Comp3() {

    console.log('Component Rendered' ,Math.random());

    let [age,setAge] =useState(20);
    let [name,setName] =useState('ajay');
    let [place,setPlace] =useState('mumbai')

    function myfunc(ev){
        // console.log(Math.random());
        // console.log(ev);
        // console.log(ev.target);
        console.log(ev.target.value);
        setAge(ev.target.value);
         }
         function myfunc1(ev){
         console.log(ev.target.value);
        setName(ev.target.value);
         }
  return (
    <div className='border w-6xl p-3 mx-auto mt-3 mb-3'>State Variable
         <hr/>
        <p>{age}</p>
        <input type="text"
        className='border'
        onChange={myfunc} />
        <hr/>

        <p>{name}</p>
        <input type="text"
        className='border'
        onBlur={myfunc1} />
        <hr/>

{/* without Creating function we use directly in single line  */}
        
        <p>{place}</p>
        <input type="text"
        className='border'
        onChange={(ev)=>{setPlace(ev.target.value)}} 
        onBlur={(ev)=>{setPlace(ev.target.value)}} />
    
        <hr/>


    </div>
  )
}
