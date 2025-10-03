import React from 'react'
import "./Layout.module.css"
import Navbar from '../Navbar/Navbar'
import {createBrowserRouter, Outlet} from 'react-router-dom'
import Footer from '../Footer/Footer'
import Home from '../Home/Home'
import Cart from '../Cart/Cart'

export default function Layout() {
  return (
    <>
    <Navbar/>
    <Outlet/>
    <Footer/>
    </>
  )
}
