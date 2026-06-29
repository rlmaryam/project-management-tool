function TaskCard({task}){


return(

<div className="bg-white p-4 rounded-lg shadow mb-3">


<h3 className="font-semibold">
{task.title}
</h3>


<p className="text-sm text-gray-500 mt-2">
{task.description}
</p>


</div>


)

}


export default TaskCard;