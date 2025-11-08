import { createContext, useState } from "react";

export const GalleryContext=createContext(null);



function GlobalContext({children}){
    const apiUrl=import.meta.env.VITE_BACKEND_URL;
    const[name,setName]=useState("Kellyuyuyguiygygyuh")
    
    return <GalleryContext.Provider value={{name,apiUrl}}>{children}</GalleryContext.Provider>
}
export default GlobalContext;