import React from 'react'
import "./CatSlider.module.css"
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import Slider from 'react-slick';

export default function CatSlider() {

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 7,
    slidesToScroll: 1,
  };

  function getCatSlider(){
    return axios.get("https://ecommerce.routemisr.com/api/v1/categories");
  }

  let {data} = useQuery({
    queryKey:["catslider"],
    queryFn:getCatSlider
  })

  let catSlider = data?.data?.data;

  return (
    <div className='container mx-auto my-10 '>
      <h1 className='ms-4 mb-3 text-2xl'>Show Popular Categories :</h1>
      <Slider {...settings}>
      {catSlider?.map((cat)=><>
      <img src={cat.image} className='h-[200px] w-full object-cover' alt="" />
      <p>{cat.name}</p>
      </>)}
      </Slider>
    </div>
  )
}
