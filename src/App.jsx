import React, { useState } from 'react'

const App = () => {

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  })

  const [errors, setErrors] = useState({})


  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })

  }

  const handleSubmit = (e) => {
    e.preventDefault()


    let newErrors = {}

    // username validation

    if (!formData.username.trim()) {
      newErrors.username = "username is required"
    }

    // email validation

    if (!formData.email.trim()) {
      newErrors.email = 'email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'invalid email'
    }


    // password validation
    if (!formData.password.trim()) {
      newErrors.password = 'password is required'
    } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{6,}$/.test(formData.password)) {
      newErrors.password = `
        at least one lowercase letter
        at least one uppercase letter
        at least one numeric digit
        at least one specific special character
        minimum length of 6 characters 
      `

    }
    setErrors(newErrors)

    // if no errors

    if (Object.keys(newErrors).length === 0) {
      alert("register successfully");
      
      setFormData({
        username: "",
        email: "",
        password: "",
      });

      setErrors({});

    }
  }





  return (
    <>
      {/* form validation */}

      <h1>Register</h1>

      <form onSubmit={(e) => handleSubmit(e)}>

        {/* name */}
        <label htmlFor="">username</label>
        <input
          type="text"
          placeholder='enter usename'
          name='username'
          value={formData.username}
          onChange={(e) => handleChange(e)}
        /><br /><br />
        <p style={{ color: 'red' }}>{errors.username}</p>

        {/* email */}
        <label htmlFor="">email</label>
        <input
          type="email"
          placeholder='enter email'
          name='email'
          value={formData.email}
          onChange={(e) => handleChange(e)}
        /><br /><br />
        <p style={{ color: 'red' }}>{errors.email}</p>


        {/* password */}
        <label htmlFor="">password</label>
        <input
          type="password"
          placeholder='enter password'
          name='password'
          value={formData.password}
          onChange={(e) => handleChange(e)}
        /><br /><br />
        <p style={{ color: 'red' }}>{errors.password}</p>


        {/* <p>{formData.username}</p>
        <p>{formData.email}</p>
        <p>{formData.password}</p> */}
        {/* button */}
        <button type='submit'>submit</button>
      </form>
    </>
  )
}

export default App
