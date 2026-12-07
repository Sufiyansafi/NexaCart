import axios from "axios";

const api = axios.create({
  baseURL: "https://nexacart-qru9.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;