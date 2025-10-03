import React from 'react'
import "./Loader.module.css"
import { Bars } from 'react-loader-spinner'

export default function Loader() {
  return (
    <div className='mt-[20%] h-[100vh]'>
      <Bars
  height="80"
  width="80"
  color="#4fa94d"
  ariaLabel="bars-loading"
  wrapperStyle={{}}
  wrapperClass="h-sceen flex justify-center items-center "
  visible={true}
  />
    </div>
  )
}
