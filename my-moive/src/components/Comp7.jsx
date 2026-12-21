import React, { useRef, useState } from 'react'

export default function Comp7() {

  console.log(Math.random());

  let [message,setMessage] =useState('');

  const text1= useRef(100);
  const text2= useRef();
  const text3= useRef();

  function myfunc(ev){
        ev.preventDefault();

        console.log(text1);
        console.log(text2);
        console.log(text3);

        let p = text1.current.value;
        let r =text2.current.value;
        let n = text3.current.value;
        
        console.log(p,r,n);

        if(p == "" || r =="" || n==""){
            setMessage('All values r Require');
        }
        else if (isNaN(p) || isNaN(r) || isNaN(n)){
           setMessage('All values Must be A Number');
        }
        else{
            p = parseFloat(p);
            r =parseFloat(r);
            n=parseFloat(n);

            r = r/12/100;
            n=n*12;

            let emi =p*r*(1+r)**n /((1+r)**n-1);
            emi =Math.round(emi);

            setMessage(`EMI :${emi}`)
        }
    }
  return (
    <div className='border w-6xl p-3 mx-auto mt-3 mb-3'>
        <h1>EMI Calculator</h1>
        <hr/>
        <form onSubmit={myfunc}>
            <input type="text"
            className='border'
            placeholder='Amount'
            ref={text1}
            /><br/>

              <input type="text"
            className='border'
            placeholder='Roi'
            ref={text2}
           /><br/>

              <input type="text"
            className='border'
            placeholder='Duration'
           ref={text3}
           /><br/>

            <button className='border'>Enter</button>
            <p>{message}</p>
            </form>
    </div>
  )
}

