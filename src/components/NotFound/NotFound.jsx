import React from 'react'
import "./NotFound.module.css"
import Img from '../../assets/img/404.jpg'

export default function NotFound() {
  return (
    <div className='container mx-auto text-center'>
      <img src={Img} alt="" />
    </div>
  )
}
