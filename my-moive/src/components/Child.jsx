import React, { memo } from 'react'
 function Child(p1) {
    console.log('child comp called', Math.random());
  return (

    <div className='container'>
          <h3>{p1.p1}</h3>
        <label for="uname"><b>Username</b></label><br/>
        <input type="text" className='border' placeholder='Enter Username' name='uname' required /><br />

         <label for="psw"><b>Password</b></label><br/>
        <input type="password" className='border' placeholder='Enter Password' name='uname' required /><br />

        <button className='border' type='submit'> Login</button>


    </div>
  )
}

export default  memo(Child)
