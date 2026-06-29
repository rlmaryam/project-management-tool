import TaskCard from "./TaskCard";


function Column({title,tasks}){


return(

<div className="bg-gray-100 p-4 rounded-lg w-80">


<h2 className="font-bold mb-4">
{title}
</h2>



{
tasks.map((task)=>(
<TaskCard 
key={task.id}
task={task}
/>
))
}



</div>

)

}


export default Column;