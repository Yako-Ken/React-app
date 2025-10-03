import "./ProductDetails.module.css"
import { data, Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import Loader from '../Loader/Loader'
import Slider from "react-slick";
import { CartContext } from "../../Context/CartContext"
import { useContext, useEffect, useState } from "react"


export default function ProductDetails() {
  let {id,category} = useParams();

   let {addtocart,addtowishlist,getwishlist} = useContext(CartContext)
  
    async function addproducttocart(productId){
    let rsponse =  await addtocart(productId);
    }

    async function addproducttowishlist(productId){
    let rsponse =  await addtowishlist(productId);
    }
   var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows:false,
    autoplay:true,
    autopalyspeed:2000
  };

  console.log(id);
  console.log(category);
  
 function getdetails(){
    return axios.get(`https://ecommerce.routemisr.com/api/v1/products`).then((data)=>{
      console.log(data);
      return data?.data?.data.filter((product)=>product.category.name === category);
    })
  }

  let {data:reproductdata,isLoading} = useQuery({
    queryKey:["relatedProducts"],
    queryFn:getdetails
  })

  console.log(reproductdata);
  

  function getDetails(){
    return axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
  }

  let {data:productdata,isLoading:isLodingDetails,isError,isFetching} = useQuery({
    queryKey:["productDetails" , id],
    queryFn:getDetails,
    gcTime:0
  })

  return (
    <>
    <div className='container mx-auto mb-12'>
      {isLodingDetails ? <Loader/>:null}
      <div className='flex gap-10 mt-4 px-12'>
        <div className='w-1/4'>
         <Slider {...settings}>
            {productdata?.data?.data.images.map((src=> <img src={src} alt="" />))}
          </Slider>
        </div>
        <div className='w-3/4'>
        <h2 className='text-black text-start text-2xl my-5'>{productdata?.data?.data.title}</h2>
        <p className='text-slate-700  my-5'>{productdata?.data?.data.description}</p>
         <p>{productdata?.data?.data.category.name}</p>
      <div className='flex justify-between items-center'>
        <p>{productdata?.data?.data.price} EGP</p>
        <p><i className='fa fa-star text-[#ffc908]'></i> {productdata?.data?.data.ratingsAverage}</p>
      </div>
      <div className='flex justify-between items-center gap-4'>
        <button onClick={()=>addproducttocart(productdata?.data?.data.id)} className='cursor-pointer bg-[#0aad0a] text-white px-4 py-2 rounded-lg w-full my-4'>Add To Cart</button>
      <button onClick={()=>addproducttowishlist(productdata?.data?.data.id)}  ><i className='fa fa-heart text-red-800 text-4xl'></i></button>
      </div>
        </div>
      </div>
    </div>
    <div className='container mx-auto pb-10'>
          {isLoading ? <Loader/>:null}
          <h2 className="ms-8">Related Products :</h2>
          <div className='flex flex-wrap ms-[20%] sm:ms-0 md:ms-0 lg:ms-0'>
          {reproductdata?.map((product)=>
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
          <button className='bg-[#0aad0a] text-white px-4 py-2 rounded-lg w-full my-4'>Add To Cart</button>
          </div>
          )}
          </div>
        </div>
    </>
  )
}
