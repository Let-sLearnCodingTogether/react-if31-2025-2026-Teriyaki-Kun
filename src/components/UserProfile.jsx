
export default function UserProfile({
    avatar = "https://avatar.iran.liara.run/public/47", 
    username = "Tanpa Nama", 
    email = "Tanpa Email"
}){
    return <div className="flex items-center space-x-3" >
        <div>    
            <img src={avatar} className="size-25" alt={username}/>
        </div>
            <div>
                <div className="font-bold capitalized ">
                {username} 
                </div>
                 <div className="text=xs italic" >
                {email}
                </div>
            </div>
    </div>

}
  
    
