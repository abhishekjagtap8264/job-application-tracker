import {useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";


function Login(){


const navigate = useNavigate();


const [email,setEmail] = useState("");

const [password,setPassword] = useState("");



const login = async()=>{


try{

console.log(email);
console.log(password);

const response = await axios.post(

"https://potential-goldfish-v6x5rw6g9x69cwwxr-5000.app.github.dev/login",

{
email,
password
}

);



console.log(response.data);



localStorage.setItem(

"token",

response.data.token

);



alert("Login Successful");


navigate("/dashboard");


}


catch(error){


console.log(error.response);


alert(
error.response?.data?.message || "Login Failed"
);


}



};



return(

<div>


<h1>
Login
</h1>


<input

placeholder="Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>



<input

placeholder="Password"

type="password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>



<button onClick={login}>

Login

</button>


</div>

)


}


export default Login;