import React from 'react'
import "./Categories.module.css"
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';

export default function Categories() {

  function getCatSlider(){
    return axios.get("https://ecommerce.routemisr.com/api/v1/categories");
  }

  let {data} = useQuery({
    queryKey:["catslider"],
    queryFn:getCatSlider
  })

  

  let catSlider = data?.data?.data;
  
  console.log(catSlider,"ddd")

  return ( 
    <div className='container mx-auto mt-10 mb-16'>
      <div className="flex flex-wrap ms-[7%] gap-8">
        {catSlider?.map((cat)=><div className='w-[30%] flex justify-center'>
        <div className='border border-gray-300 rounded-sm overflow-hidden hover:shadow-md hover:duration-400 hover:shadow-[#0aad0a]'>
        <img className='h-[320px] w-100 object-cover' src={cat.image} alt="img" />
        <h2 className='text-center text-3xl text-[#0aad0a] py-6'>{cat.name}</h2>
        </div>
        </div>
        )}
      </div>
    </div>
  )
}
