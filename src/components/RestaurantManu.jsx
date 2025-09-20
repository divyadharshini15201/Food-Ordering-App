
import { useParams } from "react-router";

import useRestaurantMenu from "../utils/useRestaurantMenu";
const RestaurantManu=()=>{
    const {resId} =useParams();
    //console.log(param)
    const resInfo=useRestaurantMenu(resId);
   
    //dont forgot this one this is very very important i got long time to find it
    if(resInfo===null)
         return "loading";
    const name=resInfo?.cards[2]?.card?.card?.info.name;
    const costForTwoMessage=resInfo?.cards[2]?.card?.card?.info.costForTwoMessage;
    const cuisines=resInfo?.cards[2]?.card?.card?.info.cuisines;

    const itemCards=resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]?.card?.card?.itemCards;
    console.log(itemCards)
      console.log(itemCards[4]?.card?.info?.name);
    return <div>
        <h1>{name}</h1>
       <h2>{costForTwoMessage}</h2>
       <h3>{cuisines}</h3>
        <h2>Menu</h2>
        <ul>
            
        {
            itemCards.map((item)=> (
                 <li key={item.card.info.id}>
                {item.card.info.name}
            </li>
            ))
        }
        </ul>
    </div>
}
export default RestaurantManu;