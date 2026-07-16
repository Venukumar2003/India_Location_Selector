import React from "react";

const StateSelector = ({states,selectedState,setSelectedState}) => {
  return (
    <div >

      <label>Select State  </label>
      <br />

      <select value={selectedState}
      onChange={(e)=>setSelectedState(e.target.value)}>

        <option value="">
           Select State
        </option>

         {states.map((state,index)=>(
                <option key={index}
                        value={state.name}> 
                        
                        {state.name}
                </option>
                
            ))}

      </select>

    </div>
  );
};

export default StateSelector;