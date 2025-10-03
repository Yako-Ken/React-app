import { createContext, useState } from "react";
 



export let CounterContext = createContext();

export function CounterContextProvider(props){
    const [counter,setcounter] = useState(30);
    return <CounterContext.Provider value={{counter,setcounter}}>
        {props.children}
    </CounterContext.Provider>
}