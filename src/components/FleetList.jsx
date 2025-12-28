import { FleetContext } from "../context/FleetContext";
import { useContext } from "react";
import FleetItem from "./FleetItem";



const FleetList=()=>{

    const {fleet}=useContext(FleetContext);

    return(
        <div>
            {
                fleet.map((flee)=>(

                    <FleetItem key={flee.id} item={flee} />
                ))
            }

        </div>


    )


}

export default FleetList;