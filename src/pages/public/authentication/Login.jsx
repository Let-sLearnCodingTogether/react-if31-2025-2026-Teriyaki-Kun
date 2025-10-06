import Logo from "../../../components/Logo"
export default function Login(){
    return(
        <div className="grid min-h-screen grid cols-1 md:grid-cols-2">
            <div className="hidden bg-image p-5 md:block">
                <div className ="flex flex-col h-full justify-between">
                    <div className="font-semibold text-2x1 text-white tracking-tight">
                    hehe
                    </div>
                <Logo/>
                </div>
                
            </div>
            <div className="font-semibold text-center text-white">
                &copy;
                2025 Hehe : Class IF31 Project   
            </div>
        </div>
    )
}