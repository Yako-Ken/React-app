import React, { useContext } from 'react'
import "./Checkout.module.css"
import { useFormik } from 'formik';
import { CartContext } from '../../Context/CartContext';

export default function Checkout() {

  let {payment,cashpayment} = useContext(CartContext);

 

    let formik = useFormik({
      initialValues: {
        details: "",
        phone: "",
        city:"",
        paymentMethod:""

            },
      onSubmit: (values) => {
        console.log(values);
        paymentcall(values);
      }
    })

     async function paymentcall(values){
    if(values.paymentMethod === "online"){
      await payment(values);
    }else if(values.paymentMethod === "cash"){
      await cashpayment(values);
    }else{
      console.warn("No payment method selected.");
      
    }
  }

  return (
    <div className='w-1/2 mx-auto'>
      <h2 className='text-[#0aad0a]'>Enter your shipping data:</h2>
       <form onSubmit={formik.handleSubmit} action="">
          <input name='details' type="text" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.details} placeholder="details" className="input w-full focus:outline-0 my-2 rounded-lg" />
          {formik.touched.details && formik.errors.details ? <div role="alert" className="alert alert-error alert-outline my-0.5">{formik.errors.details}</div> : null}
          <input name='phone' type="tel" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.phone} placeholder="phone" className="input w-full focus:outline-0 my-2 rounded-lg" />
          {formik.touched.phone && formik.errors.phone ? <div role="alert" className="alert alert-error alert-outline my-0.5">{formik.errors.phone}</div> : null}
          <div className='text-end'>
            <input name='city' type="text" onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.city} placeholder="city" className="input w-full focus:outline-0 my-2 rounded-lg" />
          {formik.touched.city && formik.errors.city ? <div role="alert" className="alert alert-error alert-outline my-0.5">{formik.errors.city}</div> : null}
          <div className='text-end'></div>
            <button type='submit' className='py-3 px-6 bg-[#0aad0a] text-white rounded-lg hover:bg-green-700'>Checkout</button>
            <fieldset className="fieldset">
  <select defaultValue="Pick a browser" className="select"
  value={formik.values.paymentMethod}
  onChange={formik.handleChange}
  >
    <option disabled={true}>Pick Payment Method</option>
    <option value="online">Online Payment</option>
    <option value="Cash">Cash Payment</option>
  </select>
  <span className="label">Optional</span>
</fieldset>
          </div>
        </form>
    </div>
  )
}
