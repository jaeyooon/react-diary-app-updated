import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.PROD ?
    'VITE_SERVER_URL' : 'http://localhost:4000'
})

export default axiosInstance;