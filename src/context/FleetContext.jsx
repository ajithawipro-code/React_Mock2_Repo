import React from "react";
import { useState } from "react";
import { createContext } from "react";

export const FleetContext=createContext();

const FleetProvider=({children})=>{

    const [fleet,setFleet] = useState([]);

    const addFleet=(name,regNo)=>{

        setFleet([...fleet, {id:Date.now(), name, regNo, available: "true"}]);


    }

    const updateFleet=(id, newname, newRegNo)=>{

        setFleet(fleet.map(
            flee=>flee.id===id ? {...flee, name:newname, regNo:newRegNo} : flee));




    }

    const deleteFleet=(id)=>{

        setFleet(fleet.filter(flee=>flee.id!==id));


    }


    return (

        <FleetContext.Provider value ={{fleet,addFleet,updateFleet,deleteFleet}}>
            {children}
        </FleetContext.Provider>
    )

}

export default FleetProvider;