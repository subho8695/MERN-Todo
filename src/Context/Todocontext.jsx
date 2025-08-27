import { createContext, useContext } from "react";
const Todocontext = createContext(null);
import { useState } from "react";


export const useTodocontext = ()=>{
    return useContext(Todocontext);
}
export const Todocontextprovider = (props)=>{
    const [active, setactive] = useState([])
    const [complete, setcomplete] = useState([])

    return (
        <Todocontext.Provider value={{active,setactive,complete,setcomplete}}>
            {props.children}
        </Todocontext.Provider>
    )
}