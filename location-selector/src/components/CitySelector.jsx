
import React from "react";

const CitySelector = ({ cities,
    selectedCity,
    setSelectedCity }) => {
    return (
        <div >
            <label className="stateLabel">Select City</label>
            <br />

            <select className="selectStateDrp" value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}>
                <option value="">
                    Select City
                </option>

                {cities.length && cities.map((city, index) => (
                    <option key={index} value={city}>
                        {city}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default CitySelector;