import axios from "axios";

const BASE_URL = "http://localhost:8181"

const axiosInstance = axios.create({
    baseURL: BASE_URL,
})

const securedAxiosInstance = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
    headers: {'Content-Type': 'application/json'}
})

export {axiosInstance, securedAxiosInstance}