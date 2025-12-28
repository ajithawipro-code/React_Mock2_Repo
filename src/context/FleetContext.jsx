import React from "react";
import { useState } from "react";
import { createContext } from "react";

export const FleetContext=createContext();

const FleetProvider=({children})=>{

    const [fleet,setFleet] = useState([]);

    const addFleet=(name,regNo)=>{

        setFleet([...fleet, {id:Date.now(), name, regNo, available: true}]);


    }

    const updateFleet=()=>{


    }

    const deleteFleet=()=>{


    }


    return (

        <FleetContext.Provider value ={{fleet,addFleet,updateFleet,deleteFleet}}>
            {children}
        </FleetContext.Provider>
    )

}

export default FleetProvider;