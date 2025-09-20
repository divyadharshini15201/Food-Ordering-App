import resList from "../utils/mockData";
import { CON_URL } from "../utils/constants";
const RestaurantCard=(props)=>{
    // console.log(props)
   
    const { resData } = props;
    const{name,avgRating,costForTwo,cuisines,cloudinaryImageId}=resData.info;
    return <div className="res-card">
        <img className="cloudinaryImage"src={CON_URL+cloudinaryImageId}></img>
       <h1>{name}</h1>
       <h2>{avgRating}</h2>
       <h3>{costForTwo}</h3>
       <h3>{cuisines.join(",")}</h3>
    </div>
}
export default RestaurantCard;