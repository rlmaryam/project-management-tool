import {useState,useContext} from "react";
import {ProjectContext} from "../context/ProjectContext";


function CreateProject(){


const {addProject}=useContext(ProjectContext);


const [name,setName]=useState("");



function handleSubmit(e){

e.preventDefault();


addProject({

id:Date.now(),

name:name,

tasks:[]

})


setName("");

}



return(

<form 
onSubmit={handleSubmit}
className="mb-8"
>


<input

value={name}

onChange={(e)=>setName(e.target.value)}

placeholder="Project name"

className="border p-2 rounded"

/>



<button

className="ml-3 bg-blue-600 text-white px-4 py-2 rounded"

>

Add Project

</button>


</form>

)


}


export default CreateProject;