import { FleetContext } from "../context/FleetContext";
import { useContext } from "react";
import FleetItem from "./FleetItem";
import './FleetCard.css'



const FleetList=()=>{

    const {fleet}=useContext(FleetContext);

    return(
        <div className="fleetlist">
            {
                fleet.map((flee)=>(

                    <FleetItem key={flee.id} item={flee} />
                ))
            }

        </div>


    )


}

export default FleetList;