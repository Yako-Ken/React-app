import { createContext, useEffect, useState } from "react";
 



export let TokenContext = createContext();

export function TokenContextProvider(props){
    const [token,settoken] = useState(null);

    useEffect(()=>{
    if(localStorage.getItem("usertoken")){
        settoken(localStorage.getItem("usertoken"))
    }
    },[])

    return <TokenContext.Provider value={{token,settoken}}>
        {props.children}
    </TokenContext.Provider>
}