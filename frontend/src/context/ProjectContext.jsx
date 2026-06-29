import {createContext,useState} from "react";


export const ProjectContext = createContext();



export function ProjectProvider({children}){


const [projects,setProjects] = useState([

{
id:1,
name:"Website Development",
tasks:[]
}

]);



const addProject=(project)=>{


setProjects([
...projects,
project
])


}




const addTask=(projectId,task)=>{


const updatedProjects = projects.map(project=>{


if(project.id === projectId){


return{

...project,

tasks:[

...project.tasks,

task

]

}


}


return project;


})


setProjects(updatedProjects);


}





return(

<ProjectContext.Provider

value={{

projects,

addProject,

addTask

}}

>


{children}


</ProjectContext.Provider>


)

}