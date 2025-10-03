import React, { useState } from 'react'
import "./SingUp.module.css"
import { useFormik } from 'formik'
import axios from "axios"
import { data, useNavigate } from 'react-router-dom'

export default function SingUp() {

  const [usemessage,setusemessage] = useState(null);
  const [useerr,setuseerr] = useState(null);
  const [isloading,setisloding] =useState(false);
  let navigate = useNavigate()
  function validate(values) {
    const errors = {}
    if (!values.name) {
      errors.name = "name is req"
    } else if (values.name.length < 3) {
      errors.name = "length cant be less than 3 chars"
    };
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

    if (!values.rePassword) {
      errors.rePassword = 'Repassword Required';
    } else if (
      values.password !== values.rePassword
    ) {
      errors.rePassword = 'Password not match';
    };

    if (!values.phone) {
      errors.phone = 'Required';
    } else if (
      !/^(002)?01[0125][0-9]{8}$/i.test(values.phone)
    ) {
      errors.phone = 'Invalid phone';
    };
    return errors;
  }

  async function registerform(values){
    setisloding(true)
 return await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup",values).then((data)=>{
  console.log(data.data.message);
  setusemessage(data.data.message)
  setuseerr(null)
  navigate("/login")
  setisloding(false)
 }).catch((err)=>{
  console.log(err.response.data.message);
  setusemessage(null)
  setuseerr(err.response.data.message)
  setisloding(false)
 });

  }

  let formik = useFormik({
    initialValues: {
      "name": "",
      "email": "",
      "password": "",
      "rePassword": "",
      "phone": ""
    },
    validate,
    onSubmit: (values) => {
      console.log(values);
      registerform(values);
    }
  })

  return (
    <>
      <div className='w-[80%] mx-auto my-4'>
        <h2 className='text-3xl font-bold my-4'>Register Now:</h2>
        {usemessage ? <div role="alert" className="alert alert-success alert-soft"><p>{usemessage}</p></div> : null}
        {useerr ? <div role="alert" className="alert alert-warning  alert-soft"><p>{useerr}</p></div> : null}
        <form onSubmit={formik.handleSubmit} action="">
          <input name='name' type="name" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.name} placeholder="Name" className="input w-full focus:outline-0 my-2 rounded-lg" />
          {formik.touched.name && formik.errors.name ? <div role="alert" className="alert alert-error alert-outline my-0.5">{formik.errors.name}</div> : null}
          <input name='email' type="email" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.email} placeholder="Email" className="input w-full focus:outline-0 my-2 rounded-lg" />
          {formik.touched.email && formik.errors.email ? <div role="alert" className="alert alert-error alert-outline my-0.5">{formik.errors.email}</div> : null}
          <input name='phone' type="tel" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.phone} placeholder="Phone" className="input w-full focus:outline-0 my-2 rounded-lg" />
          {formik.touched.phone && formik.errors.phone ? <div role="alert" className="alert alert-error alert-outline my-0.5">{formik.errors.phone}</div> : null}
          <input name='password' type="password" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.password} placeholder="Password" className="input w-full focus:outline-0 my-2 rounded-lg" />
          {formik.touched.password && formik.errors.password ? <div role="alert" className="alert alert-error alert-outline my-0.5">{formik.errors.password}</div> : null}
          <input name='rePassword' type="password" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.rePassword} placeholder="repassword" className="input w-full focus:outline-0 my-2 rounded-lg" />
          {formik.touched.rePassword && formik.errors.rePassword ? <div role="alert" className="alert alert-error alert-outline my-0.5">{formik.errors.rePassword}</div> : null}
          <div className='text-end'>
            {isloading ?
            <button type='submit' className='py-3 px-6 bg-[#0aad0a] text-white rounded-lg hover:bg-green-700'><i className='fa fa-spinner fa-spin'></i></button>
            :
            <button type='submit' className='py-3 px-6 bg-[#0aad0a] text-white rounded-lg hover:bg-green-700'>Register</button>}
          </div>
        </form>
      </div>
    </>
  )
}
