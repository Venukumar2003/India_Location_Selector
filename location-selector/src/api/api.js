
import React from "react";
import axios from "axios";

const API = axios.create({
    baseURL : "https://countriesnow.space/api/v0.1",
});



export const POST_API = axios.create({
    baseURL:"https://api.postalpincode.in"
});


export default API;