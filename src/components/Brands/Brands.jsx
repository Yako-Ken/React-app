import React from 'react'
import "./Brands.module.css"
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';

export default function Brands() {

   function getCatSlider(){
    return axios.get("https://ecommerce.routemisr.com/api/v1/brands");
  }

  let {data} = useQuery({
    queryKey:["catslider"],
    queryFn:getCatSlider
  })

  

  let catSlider = data?.data?.data;
  
  console.log(catSlider,"ddd")


  return (
   <div className='container mx-auto mt-10 mb-16'>
      <div className="flex flex-wrap ms-[10%] gap-8">
        {catSlider?.map((cat)=><div className='lg:w-[20%] md:w-[20%] w-[100%] flex justify-center'>
        <div className='border border-gray-300 rounded-sm overflow-hidden hover:shadow-md hover:duration-400 hover:shadow-[#0aad0a]'>
        <img className='h-[200px] w-100 object-fit' src={cat.image} alt="img" />
        <h2 className='text-center pb-8'>{cat.name}</h2>
        </div>
        </div>
        )}
      </div>
    </div>
  )
}
