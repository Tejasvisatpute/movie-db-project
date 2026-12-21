import React, { useState } from 'react'

export default function Comp6() {

    let [amount,setAmount] = useState('');
    let [roi,setRoi] = useState('8');
    let [duration,setDuration] = useState('');
    let [message,setMessage] = useState('');

    function myfunc(ev){
        ev.preventDefault();
        let p = amount;
        let r =roi;
        let n = duration;
        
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
            value={amount}
            onChange={(ev)=>{setAmount(ev.target.value)}} /><br/>

              <input type="text"
            className='border'
            placeholder='Roi'
            value={roi}
            onChange={(ev)=>{setRoi(ev.target.value)}} /><br/>

              <input type="text"
            className='border'
            placeholder='Duration'
            value={duration}
            onChange={(ev)=>{setDuration(ev.target.value)}} /><br/>

            <button className='border'>Enter</button>
            <p>{message}</p>
            </form>
    </div>
  )
}

