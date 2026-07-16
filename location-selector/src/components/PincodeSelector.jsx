


import React from "react";
const PincodeSelector = ({pincodes}) => {
  return (
    <div>
      <h3>Pincodes</h3>

      <ul>
        {
          pincodes.map((pincode,index)=>(
            <li key={index}>
              {pincode}
            </li>
          ))
        }
      </ul>
    </div>
  );
};

export default PincodeSelector;