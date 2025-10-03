import React, { useContext, useEffect, useState } from 'react'
import "./FeatureProducts.module.css"
import axios from 'axios'
import Loader from '../Loader/Loader'
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { CartContext } from '../../Context/CartContext';

export default function FeatureProducts() {

  let {addtocart} = useContext(CartContext)

  async function addproducttocart(productId){
  let rsponse =  await addtocart(productId);
  }

  function getproduct(){
    return axios.get("https://ecommerce.routemisr.com/api/v1/products");
  }

  let {data, isLoading ,isError,error,isFetching} = useQuery({
    queryKey: ["featureproductsData"],
    queryFn:getproduct,
  }
)
  
  return (
    <div className='container mx-auto'>
      {isLoading ? <Loader/>:null}
      {error ? <p className='text-center text-[#0aad0a] font-extrabold text-3xl mt-[15%]'>{error.message}</p> : null }
      <div className='flex flex-wrap ms-[20%] sm:ms-0 md:ms-0 lg:ms-0'>
      {data?.data?.data.map((product)=>
        <div key={product.id} className='px-5 py-4 sm:w-1/2 md:w-1/4 lg:w-1/6'>
      <Link to={`/productDetails/${product.id}/${product.category.name}`}>
      <img src={product.imageCover} className='w-full h-[320px]' alt="" />
      <h3 className='text-[#0aad0a]'>{product.category.name}</h3>
      <p>{product.title.split(" ").slice(0,2).join(" ")}</p>
      <div className='flex justify-between items-center'>
        <p>{product.price} EGP</p>
        <p><i className='fa fa-star text-[#ffc908]'></i> {product.ratingsAverage}</p>
      </div>
      </Link>
      <button onClick={()=>addproducttocart(product.id)} className='bg-[#0aad0a] cursor-pointer text-white px-4 py-2 rounded-lg w-full my-4'>Add To Cart</button>
      </div>
      )}
      </div>
    </div>
  )
}
