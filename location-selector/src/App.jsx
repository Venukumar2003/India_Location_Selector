import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'
import StateSelector from './components/StateSelector'
import CitySelector from './components/CitySelector'
import BlockSelector from './components/BlockSelector'
import PincodeSelector from './components/PincodeSelector'

import API, { POST_API } from './api/api'

function App() {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [blocks, setBlocks] = useState([]);
  const [pincodes, setPincodes] = useState([]);

  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const [selectedBlock, setSelectedBlock] = useState("");
  const [postOffices, setPostOffices] = useState([]);

  useEffect(() => {
    const fetchStates = async () => {
      try {
        const response = await API.get("/countries/states");
        console.log(response.data);


        const india = response.data.data.find(
          (country) => country.name === 'India'
        );
        setStates(india.states)

      } catch (error) {
        console.log("Error in Fetch States", error)
      }
    }
    fetchStates();
  }, [])


  useEffect(() => {
    if (selectedState) {

      const fetchCities = async () => {
        try {
          const response = await API.post("/countries/state/cities", {
            country: "India",
            state: selectedState,
          })

          console.log(response.data.data)
          setCities(response.data.data)

        } catch (error) {
          console.log("Error in Fetch cities", error)
        }
      }
      fetchCities();

    }

  }, [selectedState])

  useEffect(() => {
    if (selectedCity) {
      const fetchPostOffice = async () => {
        try {
          const response = await POST_API.get(
            `/postoffice/${selectedCity}`
          );

          console.log(response.data);
          console.log(response.data[0].PostOffice)
          const offices = response.data[0].PostOffice;
          setPostOffices(offices);

          const uniqueBlocks = [
            ...new Set(
              offices.map((office) => office.Name)
            ),
          ];
          console.log("Unique Blocks:", uniqueBlocks);

          setBlocks(uniqueBlocks);


        } catch (error) {
          console.log("Error in fetch Post Offices", error);
        }
      }
      fetchPostOffice();
    }
  }, [selectedCity])


  useEffect(() => {
    if (selectedBlock) {
      const filteredPincodes = [
        ...new Set(
          postOffices.filter((office) => office.Name === selectedBlock)
            .map((office) => office.Pincode)
        )
      ];
      setPincodes(filteredPincodes);
    }
  }, [selectedBlock, postOffices])

  //whenever state changes we need to reset all the things
  useEffect(() => {
    setSelectedCity("");
    setSelectedBlock("");;


    setCities([]);
    setBlocks([]);
    setPincodes([]);
    setPostOffices([]);
  }, [selectedState])

  useEffect(() => {
    setSelectedBlock("");
    setPincodes([]);
  }, [selectedCity]);


  const handleReset = () => {
    setSelectedState("");
    setSelectedCity("");
    setSelectedBlock("");

    setStates(states);
    setCities([]);
    setBlocks([]);
    setPincodes([]);
    setPostOffices([]);
  }




  return (
    <div className='container'>
      <h1> India Location Selector</h1>
      <div >   <StateSelector states={states}
        selectedState={selectedState}
        setSelectedState={setSelectedState} /> </div>

      {/* {selectedState && <CitySelector cities={cities} />} */}

      <div>{selectedState && <CitySelector cities={cities}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity} />}</div>

      <div  > {selectedCity && <BlockSelector blocks={blocks}
        selectedBlock={selectedBlock}
        setSelectedBlock={setSelectedBlock} />} </div>

      <div >{selectedBlock && <PincodeSelector pincodes={pincodes} />}  </div>

      <button onClick={handleReset}> Reset </button>


      <div>
        {selectedState && (
          <div className='summary'>
          <h2> Selected Details</h2>
          <p>
            <strong> State : </strong> {selectedState}
          </p>
          <p>
            <strong> City : </strong> {selectedCity}
          </p>
          <p>
            <strong> Block : </strong> {selectedBlock}
          </p>
          <p>
            <strong> Pincode : </strong>{pincodes.join(", ")}
          </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
