import { useEffect, useState } from "react";
import { MENU_API } from "../utils/constants";
const useRestaurantMenu=(resId)=>{
    //fetch tha data here
   const[resInfo,setResInfo]=useState(null);
    console.log(resInfo)
    useEffect(
        ()=>{
             fechMenu();
        },[]
        
    )
    const fechMenu=async ()=>{
        const data=await fetch(MENU_API+resId);

        const json=await data.json();
        console.log(json);
        setResInfo(json.data);

        
    };
    return resInfo;
}

export default useRestaurantMenu;