import React, { useEffect, useState } from 'react'

const ObjextExample = () => {
    const [input,setInput] = useState("");
    const [form,setForm] = useState({
        email:"",
        password:""
    })
    useEffect(()=>{
        console.log(form)
    })
    const handleChange = (e)=>{
        setInput(e.target.value)
    }
    const handleSubmit = ()=>{
        e.preventDefault()
        setForm({...form,[e.target.name]:e.target.value})
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" value={input} name='email'onChange={handleChange} placeholder='enter email' required/>
        <input type="text" value={input} name='password'onChange={handleChange}  placeholder='enter password' required/>
        <button type='submit'>submit</button>
      </form>
      <h1>{form.email}</h1>
      <h2>{form.password}</h2>
    </div>
  )
}

export default ObjextExample
