import React from "react";

const StateSelector = ({states,selectedState,setSelectedState}) => {
  return (
    <>

      <label className="stateLabel">Select State  </label>
      <br />

      <select className = "selectStateDrp" value={selectedState}
      onChange={(e)=>setSelectedState(e.target.value)}>

        <option value="">
           Select State
        </option>

         {states.length && states.map((state,index)=>(
                <option key={index}
                        value={state.name}> 
                        
                        {state.name}
                </option>
                
            ))}

      </select>

    </>
  );
};

export default StateSelector;