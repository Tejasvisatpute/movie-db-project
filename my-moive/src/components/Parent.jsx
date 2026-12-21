import React, { useState } from 'react'
import Child from './Child';

export default function Parent() {
    console.log('parent comp render',Math.random());
    let [name,setName]= useState('');
    let [brand,setBrand] =useState('');

  return (
    <div className='border p-3 w-6xl mx-auto mt-3 mb-3'>
        <h1 className='pt-3 pb-3 text-3xl uppercase text-center'>MEMO function</h1>
        <input type="text"
        className='border'
        onChange={(ev)=>{setName(ev.target.value)}} />
        <p>{name}</p>
        <hr />

         <input type="text"
        className='border'
        onChange={(ev)=>{setBrand(ev.target.value)}} />
        <p>{brand}</p>
        <hr />
        <Child p1={brand}/>

    </div>
  )
}
