import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'
import StateSelector from './components/StateSelector'
import CitySelector from './components/CitySelector'
import BlockSelector from './components/BlockSelector'
import PincodeList from './components/PincodeSelector'

import API, { POST_API } from './api/api'

function App() {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [blocks,setBlocks] = useState([]);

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

  useEffect(()=>{
    if(selectedCity){
      const fetchPostOffice=async()=>{
        try{
          const response = await POST_API.get(
            `/postoffice/${selectedCity}`
          );

          console.log(response.data);
          console.log(response.data[0].PostOffice)
          const offices = response.data[0].PostOffice;
          setPostOffices(offices);

          const uniqueBlocks = [
            ...new Set(
              offices.map((office)=>office.Division)
            ),
          ];
          console.log("Unique Blocks:", uniqueBlocks);

          setBlocks(uniqueBlocks);


        }catch(error){
          console.log("Error in fetch Post Offices",error);
        }
      }
      fetchPostOffice();
    }
  },[selectedCity])

  return (
    <>
      <h1> India Location Selector</h1>
      <StateSelector states={states}
        selectedState={selectedState}
        setSelectedState={setSelectedState} />

      {/* {selectedState && <CitySelector cities={cities} />} */}
      <CitySelector cities={cities} 
      selectedCity={selectedCity}
       setSelectedCity = {setSelectedCity} />


      <BlockSelector blocks={blocks}
      selectedBlock = {selectedBlock}
      setSelectedBlock = {setSelectedBlock} />

      <PincodeList />
    </>
  )
}

export default App
