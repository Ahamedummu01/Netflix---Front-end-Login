import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"



function App(){

   const navigate=useNavigate()
   const [user,setuser]=useState("")
   const [pass,setpass]=useState("")

   function handleuser(evt){
       setuser(evt.target.value)
   }
    function handlepass(evt){
       setpass(evt.target.value)
   }
   function check(){
      var logindetails=axios.get(` https://login-page-backend-63uw.onrender.com/login?username=${user}&password=${pass}`)
      logindetails.then(function(data){
        if(data.data === true){
            navigate("/success")
        }
        else{
        
            navigate("/fail")
        }
      })
   }


    return(
        <div>
            {/* <input onChange={handleuser} name="username" placeholder="username"></input>
            <input onChange={handlepass} name="password" placeholder="password"></input>
            <button onClick={check}>submit</button> */}

              {/* New Template  */}

              
    <div class="login-box">
        <h2>Sign In</h2>

        <div class="input-box">
            <label>Username</label>
            <input type="text" onChange={handleuser} name="username" placeholder="Enter Username"></input>
        </div>

        <div class="input-box">
            <label>Password</label>
            <input type="password" onChange={handlepass} name="password" placeholder="Enter Password"></input>
        </div>

        <button onClick={check}>Sign In</button>
        <div class="remember">
            <div class="check">
                <input type="checkbox"></input>
                <p>Remember Me  </p>
            </div>
            <p> Need Help?</p>
        </div>
        <div class="foot">
            <p>Netflix is a global streaming entertainment company that allows users to watch movies, TV shows, documentaries, anime, and original content over the internet.</p> 
            <p>(Username:ahamed@gmail.com,password:12345)</p>
        </div>
    </div>


        </div>
    )
}

export default App;