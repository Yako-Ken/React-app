import { useState } from 'react'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import Cart from './components/Cart/Cart'
import Categories from './components/Categories/Categories'
import Product from './components/Product/Product'
import Login from './components/Login/Login'
import Brands from './components/Brands/Brands'
import SingUp from './components/SingUp/SingUp'
import NotFound from './components/NotFound/NotFound'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import ProtectedRoutes from './components/ProtectedRoutes/ProtectedRoutes'
import {QueryClientProvider , QueryClient} from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import ProductDetails from './components/ProductDetails/ProductDetails'
import Toaster from 'react-hot-toast'
import Allorders from './components/Allorders/Allorders'
import Checkout from './components/Checkout/Checkout'
import WishList from './components/WishList/WishList'

function App() {

  const queryClient = new QueryClient();

  let router = createBrowserRouter([
    {path:"",element:<Layout/>,children:[
      {index:true,element:<ProtectedRoutes><Home/></ProtectedRoutes>},
      {path:"cart", element:<ProtectedRoutes><Cart/></ProtectedRoutes>},
      {path:"allorders", element:<ProtectedRoutes><Allorders/></ProtectedRoutes>},
      {path:"checkout", element:<ProtectedRoutes><Checkout/></ProtectedRoutes>},
      {path:"wishlist", element:<ProtectedRoutes><WishList/></ProtectedRoutes>},
      {path:"productDetails/:id/:category", element:<ProtectedRoutes><ProductDetails  /></ProtectedRoutes>},
      {path:"categories", element:<ProtectedRoutes><Categories/></ProtectedRoutes>},
      {path:"product", element:<ProtectedRoutes><Product/></ProtectedRoutes>},
      {path:"brands", element:<ProtectedRoutes><Brands/></ProtectedRoutes>},
      {path:"Login", element:<Login/>},
      {path:"singup", element:<SingUp/>},
      {path:"*", element:<NotFound/>},
    ]}
  ])

  return (
    <>
    <QueryClientProvider client={queryClient}>
    <RouterProvider router={router}/>
    <ReactQueryDevtools initialIsOpen={false}/>
    <Toaster/>
    </QueryClientProvider>
    </>
  )
}



export default App
