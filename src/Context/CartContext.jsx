
import axios, { AxiosHeaders } from "axios";
import { createContext, useState } from "react";


export let CartContext = createContext();


export default function CartContextProvider(props){

    const [noofitems,setnoofitems] = useState(0)
    const [total,settotla] = useState(0)
    const [cartid,setcartid] = useState(null)
    let headers ={
        token : localStorage.getItem("usertoken")
    }
    
 async function addtocart(productId){
    return await axios.post("https://ecommerce.routemisr.com/api/v1/cart" , {productId},{headers}).then((data)=>{
        console.log(data.data.message);
        setnoofitems(data.data.numOfCartItems)
        setcartid(data.data.data._id)
        settotla(data.data.data.totalCartPrice)
        return data;
    }).catch((error)=>{
        console.log(error);
        return error
    })}

    async function getcart(){
    return await axios.get(`https://ecommerce.routemisr.com/api/v1/cart` ,{headers}).then((data)=>{
        console.log(data);
        setnoofitems(data.data.numOfCartItems)
        settotla(data.data.data.totalCartPrice)
                setcartid(data.data.data._id)
        return data;
        
    }).catch((error)=>{
        console.log(error);
        return error
    })}

    async function removecart(productId){
    return await axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}` ,{headers}).then((data)=>{
        console.log(data.data.message);
        setnoofitems(data.data.numOfCartItems)
                setcartid(data.data.data._id)
        settotla(data.data.data.totalCartPrice)
        return data;
        
    }).catch((error)=>{
        console.log(error);
        return error
    })}

    async function updatcart(productId,count){
    return await axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,{count},{headers}).then((data)=>{
        console.log(data.data.message);
        setnoofitems(data.data.numOfCartItems)
        settotla(data.data.data.totalCartPrice)
                setcartid(data.data.data._id)
        return data;
        
    }).catch((error)=>{
        console.log(error);
        return error
    })}

    async function payment(shippingAddress){
    return await axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartid}?url=http://localhost:3000` , {shippingAddress},{headers}).then((data)=>{
        console.log(data.data.session.url);
        window.location.href = data.data.session.url;
        return data;
    }).catch((error)=>{
        console.log(error);
        return error
    })}

     async function cashpayment(shippingAddress){
    return await axios.post(`https://ecommerce.routemisr.com/api/v1/orders/${cartid}` , {shippingAddress},{headers}).then((data)=>{
        console.log(data.data.session.url);
        window.location.href = "http://localhost:5173";
        setnoofitems(0)
        settotla(0)
        return data;
    }).catch((error)=>{
        console.log(error);
        return error
    })}

    async function addtowishlist(productId){
    return await axios.post("https://ecommerce.routemisr.com/api/v1/wishlist" , {productId},{headers}).then((data)=>{
        console.log(data.data.message);
        return data;
    }).catch((error)=>{
        console.log(error);
        return error
    })}

     async function getwishlist(){
    return await axios.get(`https://ecommerce.routemisr.com/api/v1/wishlist` ,{headers}).then((data)=>{
        console.log(data);
        return data;
        
    }).catch((error)=>{
        console.log(error);
        return error
    })}

     async function removewishlist(productId){
    return await axios.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}` ,{headers}).then((data)=>{
        console.log(data.data.message);
        return data;
        
    }).catch((error)=>{
        console.log(error);
        return error
    })}

    return <CartContext.Provider value={{addtocart,getcart,removecart,updatcart,noofitems,total,payment,cashpayment,addtowishlist,getwishlist,removewishlist}}>{props.children}</CartContext.Provider>
}
