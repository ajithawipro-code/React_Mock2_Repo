import { FleetContext } from "../context/FleetContext";
import { useContext } from "react";

import React from "react";


const FleetItem=({item})=>{

    const {updateFleet, deleteFleet} = useContext(FleetContext);

    const handleUpdate=()=>{

        const newname=prompt("Enter new name", item.name);
        const newRegNo=prompt("Enter new RegNo", item.regNo);

        updateFleet(item.id, newname , newRegNo);


    }

    const handleDelete=()=>{

        deleteFleet(item.id);
    }

    return (

        <div>
            <p>Name: {item.name}</p>
            <p>RegNo: {item.regNo}</p>

            <button onClick={handleUpdate}>Update Fleet</button>
            <button onClick={handleDelete}>Delete</button>
        </div>
    )
}

export default React.memo(FleetItem);