import { useContext, useState } from "react"
import { FleetContext } from "../context/FleetContext"


const AddFleet=()=>{

    const {addFleet}=useContext(FleetContext);

    const [name,setName]=useState("");
    const [regNo,setRegNo]= useState("");

    const handleAddFleet=()=>{

        if(!name.trim() || !regNo.trim())
        {
            alert("Not Valid input");
            return;
        }

        addFleet(name,regNo);
        setName("");
        setRegNo("");

    }



    return (

        <div>
            <h2>Welcome to Admin DashBoard</h2>
           <h2>Add Fleet Here</h2>
           <input type="text" placeholder="Enter Driver Name" value={name} onChange={(e)=>setName(e.target.value)} />
           <input type="text" placeholder="Enter Reg Number" value={regNo} onChange={(e)=>setRegNo(e.target.value)} />

           <button onClick={handleAddFleet}>ADD FLEET</button>

        </div>



    )
}

export default AddFleet;