import Board from "../components/Board";
import { useEffect, useState } from "react";

import { getProjects, createProject } from "../services/projectService";

function Dashboard() {
  const [projects, setProjects] = useState([]);

  const [selectedProject, setSelectedProject] = useState(null);

  const [name, setName] = useState("");

  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    try {
      const res = await getProjects();

      setProjects(res.data);

      if (res.data.length > 0) {
        setSelectedProject(res.data[0]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateProject(e) {
    e.preventDefault();

    if (!name.trim()) return;

    try {
      const res = await createProject({
        name,

        description,
      });

      setProjects([...projects, res.data]);

      setSelectedProject(res.data);

      setName("");

      setDescription("");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Project Dashboard</h1>

      <form onSubmit={handleCreateProject} className="mb-6">
        <input
          type="text"
          placeholder="Project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 mr-2 rounded"
          required
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 mr-2 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Create
        </button>
      </form>

      {loading ? (
        <p>Loading projects...</p>
      ) : (
        <div className="flex gap-6">
          {/* Projects Sidebar */}

          <div className="w-1/4">
            <h2 className="font-bold text-xl mb-3">Projects</h2>

            {projects.map((project) => (
              <div
                key={project._id}
                onClick={() => setSelectedProject(project)}
                className={`cursor-pointer border p-3 mb-2 rounded 

                    ${
                      selectedProject?._id === project._id ? "bg-gray-200" : ""
                    }`}
              >
                📁 {project.name}
              </div>
            ))}
          </div>

          {/* Board */}

          <div className="w-3/4">
            {selectedProject && <Board projectId={selectedProject._id} />}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
