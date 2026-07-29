import {useNavigate} from "react-router-dom";
import {useEffect,useState} from "react";
import axios from "axios";
import JobCard from "../components/JobCard";
import "../App.css";

function App(){


const [jobs,setJobs]=useState([]);

const [company,setCompany]=useState("");

const [role,setRole]=useState("");

const [status,setStatus]=useState("Applied");

const [search,setSearch]=useState("");

const [filter,setFilter]=useState("All");

const navigate = useNavigate();

const addApplication = async()=>{


try{


await axios.post(

"https://potential-goldfish-v6x5rw6g9x69cwwxr-5000.app.github.dev/applications",


{

company,

role,

status

},


{

headers:{

Authorization:localStorage.getItem("token")

}

}


);



alert("Application Added");



window.location.reload();



}

catch(error){


console.log(error);


}



};

const logout = ()=>{

localStorage.removeItem("token");

navigate("/");

};

const syncGmail = async()=>{


try{


await axios.post(

"https://potential-goldfish-v6x5rw6g9x69cwwxr-5000.app.github.dev/sync-gmail",

{},


{

headers:{

Authorization:
localStorage.getItem("token")

}

}

);



alert("Gmail Synced");


window.location.reload();


}


catch(error){

console.log(
"SYNC ERROR:",
error.response?.data || error.message
);

alert("Sync Failed");

}


};

useEffect(()=>{



if(!localStorage.getItem("token")){

navigate("/");

}

console.log(
"TOKEN:",
localStorage.getItem("token")
);

axios.get(

"https://potential-goldfish-v6x5rw6g9x69cwwxr-5000.app.github.dev/applications",

{

headers:{


Authorization:localStorage.getItem("token")

}

}

)

.then((response)=>{

console.log("JOBS FROM BACKEND:", response.data);

setJobs(response.data);

})


.catch((error)=>{


console.log(error);


});


},[navigate]);



const filteredJobs = jobs.filter((job)=>{


const searchMatch =

job.company.toLowerCase()
.includes(search.toLowerCase())

||

job.role.toLowerCase()
.includes(search.toLowerCase());




const statusMatch =

filter==="All"

||

job.status===filter;



return searchMatch && statusMatch;



});




return(


<div className="container">


<h1 className="title">

Job Application Tracker


</h1>
<button onClick={logout}>

Logout

</button>

<button onClick={syncGmail}>

Sync Gmail

</button>


<h2>
Add Application
</h2>


<input

placeholder="Company"

onChange={(e)=>setCompany(e.target.value)}

/>


<input

placeholder="Role"

onChange={(e)=>setRole(e.target.value)}

/>


<select

value={status}

onChange={(e)=>setStatus(e.target.value)}

>

<option>
Pre Apply
</option>


<option value="Applied">
Applied
</option>


<option value="Interview">
Interview
</option>


<option value="Selected">
Selected
</option>


<option value="Rejected">
Rejected
</option>





</select>


<button onClick={addApplication}>

Add Application

</button>

<div className="stats">


<div className="card">

<h2>
Total
</h2>

<h1>
{jobs.length}
</h1>

</div>


<div className="card">

<h2>
Pre Apply
</h2>

<h1>
{
jobs.filter(
(job)=>job.status==="Pre Apply"
).length
}
</h1>

</div>


<div className="card">

<h2>
Applied
</h2>

<h1>
{
jobs.filter(
(job)=>job.status==="Applied"
).length
}
</h1>

</div>




<div className="card">

<h2>
Interview
</h2>

<h1>
{
jobs.filter(
(job)=>job.status==="Interview"
).length
}
</h1>

</div>

<div className="card">

<h2>
Selected
</h2>

<h1>
{
jobs.filter(
(job)=>job.status==="Selected"
).length
}
</h1>

</div>

<div className="card">

<h2>
Rejected
</h2>

<h1>
{
jobs.filter(
(job)=>job.status==="Rejected"
).length
}
</h1>

</div>


</div>

<input

className="search"

placeholder="Search company or role"

value={search}

onChange={(e)=>setSearch(e.target.value)}


/>



<select

value={filter}

onChange={(e)=>setFilter(e.target.value)}

>


<option>
All
</option>


<option>
Applied
</option>


<option>
Interview
</option>


<option>
Rejected
</option>


</select>





{

filteredJobs.map((job,index)=>(


<JobCard

key={index}

job={job}


/>


))


}



</div>


)


}


export default App;