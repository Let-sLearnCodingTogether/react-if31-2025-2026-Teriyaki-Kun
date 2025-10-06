export default function Logo({
    logo = "https://mdp.ac.id/mdp2020/wp-content/uploads/2021/07/logo-umdp-1-300x248-2.png" 
 
}) {
    return <div className="relative flex size-10 items-center justify-center space-x-3">
        <div ><img src={logo}  alt = "" /></div>
    </div>
}