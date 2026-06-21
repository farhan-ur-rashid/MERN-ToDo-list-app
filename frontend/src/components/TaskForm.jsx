import { useState } from "react";
import API from "../api/api";

function TaskForm({ updateTasks }) {

    const [task, setTask] = useState({
        title: "",
        description: "",
        status: "pending",
    });


    const handleChange = (e) => {
        setTask({
            ...task,
            [e.target.name]: e.target.value
        });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/tasks", task);

            console.log(response.data);

            alert("Task Created Successfully");

            updateTasks();

            setTask({
                title: "",
                description: "",
                status: "pending",
            });

        } catch (error) {
            console.error(error);
        }
    };


    return (
        <div className="container mt-5">

            <div className="card shadow-lg border-0">

                <div className="card-header bg-primary text-white text-center">
                    <h2 className="mb-0">Add New Task</h2>
                </div>


                <div className="card-body p-4">

                    <form onSubmit={handleSubmit}>


                        <div className="mb-3">
                            <label className="form-label fw-bold">
                                Task Title
                            </label>

                            <input
                                type="text"
                                name="title"
                                className="form-control form-control-lg"
                                placeholder="Enter task title"
                                value={task.title}
                                onChange={handleChange}
                            />
                        </div>



                        <div className="mb-3">

                            <label className="form-label fw-bold">
                                Description
                            </label>

                            <textarea
                                name="description"
                                className="form-control"
                                rows="4"
                                placeholder="Enter task description"
                                value={task.description}
                                onChange={handleChange}
                            />

                        </div>



                        <div className="mb-3">

                          

                            

                        </div>



                        <button 
                            type="submit"
                            className="btn btn-primary btn-lg w-100 shadow"
                        >
                            Create Task
                        </button>


                    </form>

                </div>

            </div>

        </div>
    );
}

export default TaskForm;