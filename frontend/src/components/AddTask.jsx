import {useState,useContext} from "react";
import {ProjectContext} from "../context/ProjectContext";


function AddTask({projectId}){


const {addTask}=useContext(ProjectContext);



const [task,setTask]=useState({

title:"",
description:"",
status:"Todo"

});



function handleSubmit(e){

e.preventDefault();



addTask(

projectId,

{

id:Date.now(),

...task

}


)



setTask({

title:"",
description:"",
status:"Todo"

})


}




return(

<form

onSubmit={handleSubmit}

className="bg-white p-5 rounded shadow mb-6"

>


<input


placeholder="Task title"


className="border p-2 w-full mb-3"


value={task.title}


onChange={(e)=>

setTask({

...task,

title:e.target.value

})

}


/>



<textarea


placeholder="Description"


className="border p-2 w-full mb-3"


value={task.description}


onChange={(e)=>

setTask({

...task,

description:e.target.value

})

}


/>



<select

className="border p-2 mb-3"


value={task.status}


onChange={(e)=>

setTask({

...task,

status:e.target.value

})

}


>


<option>
Todo
</option>


<option>
In Progress
</option>


<option>
Completed
</option>


</select>



<br/>


<button

className="bg-green-600 text-white px-5 py-2 rounded"

>

Add Task

</button>


</form>

)


}


export default AddTask;