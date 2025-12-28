import { FleetContext } from "../context/FleetContext";
import { useContext } from "react";
import './FleetCard.css'

import React from "react";


const FleetItem=({item})=>{

    const {updateFleet, deleteFleet} = useContext(FleetContext);

    const handleUpdate=()=>{

        const newname=prompt("Enter new name", item.name);
        const newRegNo=prompt("Enter new RegNo", item.regNo);

        updateFleet(item.id, newname , newRegNo);


    }

    const handleDelete=()=>{

        alert("Are you sure to delete");
        
        deleteFleet(item.id);
    }

    return (

        <div className="fleetcard">
        
            <p><b>Name:</b> {item.name}</p>
            <p><b>RegNo: </b>{item.regNo}</p>
            <p><b>Availability: </b>{item.available}</p>

            <button onClick={handleUpdate}>Update Fleet</button>
            <button onClick={handleDelete}>Delete</button>
        </div>
    )
}

export default React.memo(FleetItem);