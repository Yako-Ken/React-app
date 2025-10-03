import { Link, NavLink, useNavigate } from 'react-router-dom'
import Logo from '../../assets/img/freshcart-logo.svg'
import './Navbar.module.css'
import { TokenContext } from '../../Context/TokenContext'
import { useContext, useEffect } from 'react'
import { CartContext } from '../../Context/CartContext'

export default function Navbar() {

  let {token,settoken} = useContext(TokenContext)
  let {noofitems,getcart} = useContext(CartContext)
  let navigate = useNavigate()
  function logOut() {
    localStorage.removeItem("usertoken")
    settoken(null)
    navigate("/login")
  }

  async function getallcart() {
  let respone =  await getcart();
  // console.log(respone);
  // setcartitems(respone.data.data.products);
  // setisloding(false);
  }

  useEffect(()=>{
    if(localStorage.getItem("usertoken")){
      getallcart()
    }
  },[])

  return (
    <div className="bg-slate-200" >
    <div className="navbar w-[90%] mx-auto">
  <div className="navbar-start">
    {token ? <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
      <li><NavLink to={'./'}  className="text-lg">Home</NavLink></li>
      <li><NavLink to={'./cart'} className="text-lg">Cart</NavLink><div className="badge badge-success absolute top-1 right-0">{noofitems}</div></li>
      <li><NavLink to={'./wishlist'}  className="text-lg">WishList</NavLink></li>
      <li><NavLink to={'./product'}  className="text-lg">Product</NavLink></li>
      <li><NavLink to={'./categories'}  className="text-lg">Categories</NavLink></li>
      <li><NavLink to={'./Brands'}  className="text-lg">Brands</NavLink></li>
      </ul>
    </div>:null}
    <a href='./'><img src={Logo} alt="" /></a>
  </div>
  {token ? <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      <li><NavLink to={'./'} className="text-lg">Home</NavLink></li>
      <li><NavLink to={'./cart'} className="text-lg">Cart</NavLink><div className="badge badge-success absolute top-[-10px] right-[-10px]">{noofitems}</div></li>
       <li><NavLink to={'./wishlist'}  className="text-lg">WishList</NavLink></li>
      <li><NavLink to={'./product'} className="text-lg">Product</NavLink></li>
      <li><NavLink to={'./categories'} className="text-lg">Categories</NavLink></li>
      <li><NavLink to={'./Brands'} className="text-lg">Brands</NavLink></li>
    </ul>
  </div>: null}
  <div className="navbar-end">
     <ul className="menu menu-horizontal px-1">
      {token ? 
      <li><a onClick={()=>logOut()} className="text-lg">Logout</a></li>
      :
      <>
      <li><NavLink to={'./singup'} className="text-lg">Register</NavLink></li>
      <li><NavLink to={'./login'} className="text-lg">Login</NavLink></li>
      </>}
    </ul>
  </div>
</div>
    <div/>
    </div>
  )
}
