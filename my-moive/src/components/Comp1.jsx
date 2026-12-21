import React from 'react'

export default function Comp1(props) {
    console.log(props);

    function myfunc(){}
   props.p1=900;

  return (
    <div className='border w-6xl p-3 mx-auto mt-3 mb-3'>Props Example <hr/>
      <p>{props.p1}</p>
      <p>{props.p2}</p>
      <p>{props.p3}</p>
    <p>
        <button className='border' onClick={myfunc}>Enter</button>
    </p>
    </div>
  
  )
}

