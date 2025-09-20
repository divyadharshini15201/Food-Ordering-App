import React from "react";
import RestaurantCard from "./RestaurantCard";
import resList from "../utils/mockData";
import { useState } from "react";
import { useEffect } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
const Body=()=>{
  const [ListofRestaurant,setListofRestaurant]=useState([]);
  const[filteredRestaurant,setFilteredRestaurant]=useState([]);
  // console.log(ListofRestaurant);
  const [searchText,setSearchText]=useState("");
  useEffect(()=>{
    fetchData();
  },[]);
  const fetchData=async () => {
    const data=await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9352403&lng=77.624532&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
    const json=await data.json();
    // console.log(json);
    
    setListofRestaurant(json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants)
    setFilteredRestaurant(json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants)

  };
   
  const onlineStatus=useOnlineStatus();  //true
  
  if(onlineStatus === false)
    return (
    <h1>{"Check your internet connection"}

    </h1>);
  
 
     return ListofRestaurant.length===0? <Shimmer></Shimmer> :( 
    <div className="body-container">
       <div className="search">
         <input type="text" className="search-box" placeholder="search" value={searchText} onChange={(e)=>
          {
             setSearchText(e.target.value)
          }
         }></input>
         <button className="search-btn" onClick={()=>{
          //filter the res  and update the ui logic
          const filteredRes=ListofRestaurant.filter((res)=>{
              return res.info.name.toLowerCase().includes(searchText.toLowerCase())
          });
          setFilteredRestaurant(filteredRes)
         }}>Search</button>

       </div>
        
         <button onClick={()=>{
           const filterLogic=ListofRestaurant.filter((res)=>{
            return res.info.avgRating>=4.6;
           });
          setListofRestaurant(filterLogic);
         }

         }>Top Restaturant</button>
        <h1>Restaurants with online food delivery in Bangalore</h1>
       
        <div className="res-container">
        {
          filteredRestaurant.map((restaurant)=>(
            <Link  key={restaurant.info.id} to={"/res/"+restaurant.info.id}><RestaurantCard key={restaurant.info.id} resData={restaurant}></RestaurantCard></Link>))
        };
            </div>
    </div> );

}
export default Body;