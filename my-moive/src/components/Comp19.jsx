import React, { useLayoutEffect, useRef ,useEffect} from 'react'

export default function Comp19() {

    let  x1 =useRef();
    let  x2 =useRef();

    // console.log(x1.current)

    useLayoutEffect(()=>{
        // console.log('effect')
        // console.log(x1)
        x1.current.style.display ="none"
    },[])
    function myfunc(){
        console.log('test');

        if(x2.current.value == ""){
            x1.current.style.display ='block'
        }
        else{
            x1.current.style.display ='none'

        }
    }


  return (
    <div className='border p-3 w-6xl mx-auto mt-3 mb-3'>
    <h1 className='pt-3 pb-3  text-3xl uppercase text-center'>Use Layout Effect hook </h1>
    <input type="text"ref={x2} className='border' />
    <button onClick={myfunc} className='border'>Enter</button>
    <p ref={x1} style={{"background":"gray"}}>Data Required</p>
  </div>
  )
}
