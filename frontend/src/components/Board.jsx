import { useEffect, useState } from "react";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/taskService";

import { createComment, getComments } from "../services/commentService";

function Board({ projectId }) {
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");

  const [comments, setComments] = useState({});

  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    if (projectId) {
      loadTasks();
    }
  }, [projectId]);

  async function loadTasks() {
    try {
      const res = await getTasks(projectId);

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function addTask() {
    try {
      const res = await createTask({
        title,

        projectId,
      });

      setTasks([...tasks, res.data]);

      setTitle("");
    } catch (error) {
      console.log(error);
    }
  }

  async function changeStatus(id, status) {
    try {
      const res = await updateTask(
        id,

        {
          status,
        },
      );

      setTasks(tasks.map((task) => (task._id === id ? res.data : task)));
    } catch (error) {
      console.log(error);
    }
  }

  async function removeTask(id) {
    try {
      await deleteTask(id);

      setTasks(tasks.filter((task) => task._id !== id));
    } catch (error) {
      console.log(error);
    }
  }

  async function loadComments(taskId) {
    try {
      const res = await getComments(taskId);

      setComments({
        ...comments,

        [taskId]: res.data,
      });
    } catch (error) {
      console.log(error);
    }
  }

  async function addComment(taskId) {
    try {
      const res = await createComment({
        text: commentText,

        taskId,
      });

      setComments({
        ...comments,

        [taskId]: [...(comments[taskId] || []), res.data],
      });

      setCommentText("");
    } catch (error) {
      console.log(error);
    }
  }

  const columns = [
    {
      name: "Todo",

      status: "Todo",
    },

    {
      name: "In Progress",

      status: "In Progress",
    },

    {
      name: "Completed",

      status: "Completed",
    },
  ];

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Tasks</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New Task"
        className="border p-2 rounded"
      />

      <button
        onClick={addTask}
        className="bg-green-600 text-white px-3 py-2 ml-2 rounded"
      >
        Add Task
      </button>

      <div className="grid grid-cols-3 gap-4 mt-6">
        {columns.map((column) => (
          <div key={column.status} className="bg-gray-100 p-4 rounded">
            <h3 className="font-bold mb-3">{column.name}</h3>

            {tasks

              .filter((task) => task.status === column.status)

              .map((task) => (
                <div
                  key={task._id}
                  className="bg-white p-3 mb-3 rounded shadow"
                >
                  <h4 className="font-bold">{task.title}</h4>

                  <select
                    value={task.status}
                    onChange={(e) =>
                      changeStatus(
                        task._id,

                        e.target.value,
                      )
                    }
                    className="border mt-2"
                  >
                    <option>Todo</option>

                    <option>In Progress</option>

                    <option>Completed</option>
                  </select>

                  <button
                    onClick={() => loadComments(task._id)}
                    className="text-blue-600 block mt-3"
                  >
                    View Comments
                  </button>

                  {comments[task._id]?.map((comment) => (
                    <p key={comment._id} className="mt-1">
                      💬 {comment.text}
                    </p>
                  ))}

                  <input
                    placeholder="Write comment"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    className="border p-1 mt-2 w-full"
                  />

                  <button
                    onClick={() => addComment(task._id)}
                    className="bg-blue-500 text-white px-2 py-1 mt-2 rounded"
                  >
                    Send
                  </button>

                  <button
                    onClick={() => removeTask(task._id)}
                    className="text-red-500 block mt-3"
                  >
                    Delete
                  </button>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Board;
