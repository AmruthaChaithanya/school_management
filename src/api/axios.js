import axios from "axios";


export const api = axios.create({
    baseURL: "https://backend-school-gkvk.onrender.com",
    headers: { "Content-Type": "application/json" }
});