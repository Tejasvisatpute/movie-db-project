import React, { useState } from 'react'

export default function Comp4() {
    console.log('Component Rendered',Math.random());

    const [name,setName]= useState('Tejasvi');
    const [age,setAge]= useState('');
    const [place,setPlace]= useState('');

    function myfunc(ev){
        ev.preventDefault();
        console.log('test');
        console.log(name,age,place);

        let info ={
            userName:name,
            userAge:age,
            userPlace:place

        }
        console.log(info);
    }

  return (
    <div className='border w-6xl p-3 mx-auto mt-3 mb-3'>State Variable (Form Handling)
        <hr/>
        <form  onSubmit={myfunc}>
            <input type="text"
            placeholder='name'
            className='border'
            value={name}
            onChange={(ev)=>{setName(ev.target.value)}}
            onBlur={(ev)=>{setName(ev.target.value)}}/>
            <br />
            <input type="text"
            placeholder='age'
            className='border'
            value={age}
            onChange={(ev)=>{setAge(ev.target.value)}}
            onBlur={(ev)=>{setAge(ev.target.value)}}/>
            <br />
            <input type="text"
            placeholder='place'
            className='border'
            value={place}
            onChange={(ev)=>{setPlace(ev.target.value)}}
            onBlur={(ev)=>{setPlace(ev.target.value)}}/>
            <br />
            <button type='submit' className='border'>Enter</button>
        </form>

    </div>
  )
}
