import React, { useContext, useEffect, useState } from 'react'
import "./WishList.module.css"
import { CartContext } from '../../Context/CartContext';
import Loader from '../Loader/Loader';
import { useParams } from 'react-router-dom';

export default function WishList() {



  let {getwishlist ,addtocart,removewishlist} = useContext(CartContext)

  const [isloding,setisloding] = useState(true)
  
    const [wishlistitems,setwishlistitems] = useState([]);

    async function addproducttocart(productId){
    let rsponse =  await addtocart(productId);
    }
    
     async function removeproduct(productId) {
  let respone =  await removewishlist(productId);
  console.log(respone);
  getwishlistitems()
  }

    async function getwishlistitems() {
    let respone =  await getwishlist();
    console.log(respone);
    setwishlistitems(respone.data.data);
    setisloding(false);
    }

    useEffect(()=>{
        getwishlistitems()
      },[])

  return (
    <div className='container mx-auto my-12'>
      {isloding ? <Loader/> : null}
      <div className="overflow-x-auto ms-10">
      <h2 className='text-3xl text-[#0aad0a] my-5'>My wish List : </h2>
  <table className="table">
    {/* head */}
    <thead>
      <tr className='text-center'>
        <th>Product Image</th>
        <th>Product Name</th>
        <th>Unit Price</th>
        <th>Add To Cart</th>
        <th>Remove From WishList</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
      {wishlistitems?.map((item)=><tr className='text-center my-3'>
        <td key={item?.id} className='flex justify-center'>
          <div className="flex items-center gap-3">
              <div className="w-[100px] h-[100px]">
                <img
                  src={item?.imageCover}
                  className='w-full'
                  alt="Avatar Tailwind CSS Component" />
              </div>
          </div>
        </td>
        <td>
         {item?.title}
        </td>
        <th>
          {item?.price} EGP
        </th>
        <th>
          <button onClick={()=>addproducttocart(item?.id)} className='text-[#0aad0a] px-3 py-2 cursor-pointer'>Add</button>
        </th>
         <th>
          <button onClick={()=>removeproduct(item?.id)} className='text-[#0aad0a] px-3 py-2 cursor-pointer'>Remove</button>
        </th>
      </tr>)} 
    </tbody>
  </table>
</div>
    </div>
  )
}
