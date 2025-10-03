import "./Login.module.css"
import { useFormik } from 'formik'
import axios from "axios"
import { data, useNavigate } from 'react-router-dom'
import React, { useContext, useState } from 'react'
import { TokenContext } from "../../Context/TokenContext"

export default function Login() {
  let {token,settoken} = useContext(TokenContext)
  const [usemessage, setusemessage] = useState(null);
  const [useerr, setuseerr] = useState(null);
  const [isloading, setisloding] = useState(false);
  let navigate = useNavigate()
  function validate(values) {
    const errors = {}
    if (!values.email) {
      errors.email = 'email Required';
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
    ) {
      errors.email = 'Invalid email address';
    };

    if (!values.password) {
      errors.password = 'Password Required';
    } else if (
      !/^[A-Z][a-z0-9]{3,9}$/i.test(values.password)
    ) {
      errors.password = 'Invalid Password';
    };
    return errors;
  }
  let formik = useFormik({
    initialValues: {
      "email": "",
      "password": "",
    },
    validate,
    onSubmit: (values) => {
      console.log(values);
      loginform(values);
    }
  })
  async function loginform(values) {
    setisloding(true)
    return await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin", values).then((data) => {
      console.log(data.data.token);
      localStorage.setItem("usertoken",data.data.token)
      settoken(data.data.token)
      setusemessage(data.data.message)
      setuseerr(null)
      navigate("/")
      setisloding(false)
    }).catch((err) => {
      console.log(err.response.data.message);
      setusemessage(null)
      setuseerr(err.response.data.message)
      setisloding(false)
    });

  }
  return (
    <>
      <div className='w-[80%] mx-auto my-4'>
        <h2 className='text-3xl font-bold my-4'>Login now:</h2>
        {usemessage ? <div role="alert" className="alert alert-success alert-soft"><p>{usemessage}</p></div> : null}
        {useerr ? <div role="alert" className="alert alert-warning  alert-soft"><p>{useerr}</p></div> : null}
        <form onSubmit={formik.handleSubmit} action="">
          <input name='email' type="email" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.email} placeholder="Email" className="input w-full focus:outline-0 my-2 rounded-lg" />
          {formik.touched.email && formik.errors.email ? <div role="alert" className="alert alert-error alert-outline my-0.5">{formik.errors.email}</div> : null}
          <input name='password' type="password" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.password} placeholder="Password" className="input w-full focus:outline-0 my-2 rounded-lg" />
          {formik.touched.password && formik.errors.password ? <div role="alert" className="alert alert-error alert-outline my-0.5">{formik.errors.password}</div> : null}
          <div className='text-end'>
            {isloading ?
            <button type='submit' className='py-3 px-6 bg-[#0aad0a] text-white rounded-lg hover:bg-green-700'><i className='fa fa-spinner fa-spin'></i></button>
            :
            <button type='submit' className='py-3 px-6 bg-[#0aad0a] text-white rounded-lg hover:bg-green-700'>Login</button>}
          </div>
        </form>
      </div>
    </>
  )
}
