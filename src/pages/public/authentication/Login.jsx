import http from "../../../api/apiClient"
import Input from "../../../components/ui/Input"
import { useState } from "react"

export function Login() {
    const[form, setForm]= useState({
        email : "",
        password : ""
    })

    

    const handleFormChange = (event) => {
        const {name, value}= event.target

        setForm({
            ...form,
            [name] : value
        })
    }
    const handleLogin =async(event) => {
        event.preventDefault()
        const response = await http.post("/login", form)
        console.log(response)

        if(response.status === 200){
            sessionStorage.setItem("token-bebas", 
            response.data.data.token)
            
            fetchSpots()
        }
      
    }
    const [spots, setSpots] = useState([])

    
    const fetchSpots = async() => {
        const response = await http.get("/spots")
        console.log(response)

        setSpots(response.data.data.data    )
    }


    return <div>
        <form onSubmit={handleLogin}>
            {JSON.stringify(form)}
            <Input 
            type = "email" 
            name = "email"
            value= {form.email}
            onChange= {handleFormChange}
            placeholder= "Email"/>
            <Input 
            type = "password" 
            name = "password"
            value= {form.password}
            onChange= {handleFormChange} 
            placeholder= "Password"/>
            <button type= "submit">Login</button>
        </form>
    </div>
}