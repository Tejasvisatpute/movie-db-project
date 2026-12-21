// controlled Componentes

import React, { useState } from 'react'

export default function Comp8() {

    const[pancard,setPancard]= useState('');
    const[message,setMessage]= useState('');
    const[status,setStatus]= useState('true');

    const[city ,setCity] =useState([
        {name:"mumbai" ,value:1},
        {name:"Thane" ,value:1},

        {name:"Baroda" ,value:2},
        {name:"Surat" ,value:2},

    ])
    const[record,setRecord] = useState(city)
    
    function myfunc (ev){
        console.log(ev.target.value);
        let val =ev.target.value;
        val =val.toUpperCase();
        if(val == "" || val.length !=10){
            setMessage('Invalid Pancard')
            setStatus(true);

        }
        else{
            setMessage('Valid Pancard');
            setStatus(false);
        }
        setPancard(val);

    }
    function myfunc1(){
        console.log('clickd')
    }

    function myfunc3(ev){
        console.log(ev.target.value);
        let arr =city;

        let ans =arr.filter(obj=> obj.value == ev.target.value);
        console.log(ans);
        setRecord(ans);
    }
  return (
    <div className='border w-6xl p-3 mx-auto mt-3 mb-3'>
         <h1>Controlled Component</h1>
         <hr />
         <input type="text"
         className='border'
         value={pancard}
         onChange={myfunc} />

         <span>{message}</span>
            <button disabled={status} className='border' onClick={myfunc1}>Enter</button>

            <hr />
            <select onChange={myfunc3}>
                <option value="1">Maharastra</option>
                <option value="2">Gujrat</option>
            </select>
            <select >
                {
                    record.map(val=>
                        <option>{val.name}</option>
                    )
                }
            </select>
    </div>
  )
}
