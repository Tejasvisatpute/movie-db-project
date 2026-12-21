import {useState} from  'react'


function Comp5(){
    
    console.log('component rendered' , Math.random());

    const[formData, setFormData] = useState({
        userName:'user1',
        userAge:"20",
        userPlace:"mumbai"
    });
    
    function handleChange(ev){
        // console.log(ev);
        console.log(ev.target, ev.target.name);
        console.log(ev.target.value);

        let name = ev.target.name;
        let value = ev.target.value;
        setFormData((prevData)=>({
            // console.log(prevData);
            ...prevData,
            [name]:value
        }))
        
    }
    function myfunc(ev){
        // alert()
        ev.preventDefault();
        const {userName, userAge, userPlace} = ev.target.elements;
        
        let info = {
            userName:userName.value,
            userAge:userAge.value,
            userPlace:userPlace.value
        }
        console.log(info);
        
    }
    return (
        <div className="border w-6xl p-3 mx-auto mt-3 mb-3">
            State Variable (Form Handling)
            <hr />
            <p>
                {formData.userName}
                {formData.userAge}
                {formData.userPlace}
            </p>
            <form onSubmit={myfunc}>
                 <input type='text'
                placeholder='Name'
                className='border'
                name="userName"
                value={formData.userName}
                onChange={handleChange} /> 
                <br />
                <input type='text'
                placeholder='Age'
                className='border' 
                name="userAge"
                value={formData.userAge}
                onChange={handleChange}/> <br />
                <input type='text'
                placeholder='Place'
                className='border' 
                name="userPlace"

                value={formData.userPlace}
                onChange={handleChange}/> <br /> 
                <button type='submit' className='border'>Enter</button>
            </form>
        </div>
    )
}

export default Comp5;
