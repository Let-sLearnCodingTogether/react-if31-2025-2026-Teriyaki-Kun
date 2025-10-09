import axios from "axios";

const http = axios.create({
    baseURL : "http://192.168.5.6:8000/api" ,
    headers:{
        Accept : "application/json"
    }
})

http.interceptors.request.use((config) => {
    const token = sessionStorage.getItem("token-bebas")
    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
}, (error) => {
    return Promise.reject(error)
})

export default http