import axios from "axios";

const BASE_URL = 'https://t-mark-28-01-69-backend.onrender.com/';

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type' : 'application/json'
    },
});

export default api;
