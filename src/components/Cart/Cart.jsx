import React, { useContext, useEffect, useState } from 'react'
import "./Cart.module.css"
import { CartContext } from '../../Context/CartContext'
import Loader from '../Loader/Loader'
import { Link } from 'react-router-dom'

export default function Cart() {

  let {getcart,removecart ,updatcart,total} = useContext(CartContext)

  const [isloding,setisloding] = useState(true)

  const [cartitems,setcartitems] = useState([]);

  async function getallcart() {
  let respone =  await getcart();
  console.log(respone);
  setcartitems(respone.data.data.products);
  setisloding(false);
  }

  async function removeproduct(productId) {
  let respone =  await removecart(productId);
  console.log(respone);
  setcartitems(respone.data.data.products);
  }

   async function updatpcart(productId,count) {
  let respone =  await updatcart(productId,count);
  console.log(respone);
  setcartitems(respone.data.data.products);
  }

  useEffect(()=>{
    getallcart()
  },[])

  return (
    
    <div className='container mx-auto my-12'>
      {isloding ? <Loader/> : null}
      <div className="overflow-x-auto ms-10">
      <h2 className='text-3xl text-[#0aad0a] my-5'>Cart Data : </h2>
  <table className="table">
    {/* head */}
    <thead>
      <tr className='text-center'>
        <th>Product Image</th>
        <th>Product Name</th>
        <th>QTY</th>
        <th>Unit Price</th>
        <th>Total Price</th>
        <th>Method</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
      {cartitems.map((item)=><tr className='text-center my-3'>
        <td key={item?.product?.id} className='flex justify-center'>
          <div className="flex items-center gap-3">
              <div className="w-[100px] h-[100px]">
                <img
                  src={item?.product?.imageCover}
                  className='w-full'
                  alt="Avatar Tailwind CSS Component" />
              </div>
          </div>
        </td>
        <td>
         {item?.product?.title}
        </td>
        <td>
          <button onClick={()=>updatpcart(item?.product?.id,item.count+1)} className='border-2 border-[#0aad0a] px-2 py-3 rounded-full cursor-pointer'> +</button>
          <span className='px-4'>{item?.count}</span>
          <button onClick={()=>updatpcart(item?.product?.id,item.count-1)} className='border-2 border-[#0aad0a] px-2 py-3 rounded-full cursor-pointer'> -</button>
        </td>
        <th>
          {item?.price} EGP
        </th>
         <th>
          {item.price * item.count} EGP
        </th>
         <th>
          <button onClick={()=>removeproduct(item?.product?.id)} className='text-[#0aad0a] px-3 py-2 cursor-pointer'>Remove</button>
        </th>
      </tr>)} 
      <tr className='text-center text-3xl relative'>
        <td>Total Price</td>
        <td colSpan="4"> {total} EGP</td>
        <td><Link to="/checkout"><button className='text-[#0aad0a] px-3 py-2 cursor-pointer'>CheckOut</button></Link></td>
      </tr>
    </tbody>
  </table>
</div>
    </div>
  )
}
