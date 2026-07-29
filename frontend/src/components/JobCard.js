import axios from "axios";


function JobCard({job}){


const updateStatus = async(e)=>{


const newStatus = e.target.value;



await axios.put(


`https://potential-goldfish-v6x5rw6g9x69cwwxr-5000.app.github.dev/applications/${job._id}`,

{

status:newStatus

},

{

headers:{

Authorization:localStorage.getItem("token")

}

}


);


window.location.reload();


};



return(

<div className="card">


<h2>
{job.company}
</h2>


<p>
Role: {job.role}
</p>



<p>

Status:


<select

value={job.status}

onChange={updateStatus}

>


<option>
Applied
</option>


<option>
Interview
</option>


<option>
Selected
</option>


<option>
Rejected
</option>


</select>


</p>



<h3>
History
</h3>


{

job.history && job.history.map((item,index)=>(


<p key={index}>

{item.status}

<br/>

{new Date(item.date).toDateString()}


</p>


))

}



</div>


)


}


export default JobCard;