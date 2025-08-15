import React, { useState } from 'react'

const MyForm = () => {
    let [name ,setName]=useState("")
    let [email ,setEmail]=useState("")
    let [assword ,setPassword]=useState("")

    let [emailError, setEmailError]=useState("")


    const Signup=(event)=>{
        event.preventDefault()
        //alert("form submitted")
        //console.log("form submitted")
        let name = document.getElementById("name").value
        let email = document.getElementById("email").value
        let password = document.getElementById("password").value
        let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
        
        if(name=="" || email=="" || password==""){
        alert("all fields are required")
    }else if(emailPattern.test(email) == false){
      //alert("Please enter a valid email")
      setEmailError("Please enter a valid email")
    }
    else{
      setEmailError("");

    setName(name);
    setEmail(email);
    setPassword(password);
    
    alert("Signup Successfully");
  }
}
  return (
    <div>
      <form onSubmit={Signup} className='container my-5 mx-4'>
        <h1 className='myheading' style={{color:"blue"}}>Sign Up</h1>
        <input type="text" placeholder='Enter your name' id='name' className="form-control my-2" />
        <input type="email" placeholder='Enter your email' id='email' className="form-control my-2" />
        {emailError !="" && <p className='text-danger'>Invalid email format</p>}
        <input type="password" placeholder='Enter your password' id='password' className="form-control my-2" />
        <button className='btn btn-warning'>Signup</button>
      </form>
    </div>
  )
}


export default MyForm
