
import {useEffect,useState} from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/api';

function TaskList({refresh}) {
    const [tasks, setTasks] = useState([]);
    const navigate = useNavigate();

     const getTasks = async () => {
        try {
            const response = await API.get("/tasks");
            setTasks(response.data.data);
        } catch (error) {
            console.error(error);
        }
    };
    // for delete
    const deleteTask = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }
        try{
            await API.delete(`/tasks/${id}`);
            setTasks(tasks.filter((task) => task._id !== id));
        }
        catch(error){
            console.error(error);
            alert("Sorry, your data is not deleted from the database");
        }

    };
    useEffect(() => {
        getTasks();
    }, [refresh]);
   return (
    <div className="container mt-5">

        <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="text-primary ">All Tasks</h1>

            <span className="badge bg-dark fs-6">
                Total Tasks: {tasks.length}
            </span>
        </div>


        <div className="row">

            {
                tasks.map((task) => (
                    <div className="col-md-6 col-lg-4 mb-4" key={task._id}>

                        <div className="card shadow h-100 border-0">

                            <div className="card-body">

                                <h4 className="card-title text-primary">
                                    {task.title}
                                </h4>

                                <p className="card-text text-muted">
                                    {task.description}
                                </p>


                                <span className="badge bg-warning text-dark mb-3">
                                    {task.status}
                                </span>


                                <div className="d-flex gap-2">

                                    <button 
                                        className="btn btn-outline-primary btn-sm"
                                        onClick={() => navigate(`/edit-task/${task._id}`)}
                                    >
                                        ✏️ Edit
                                    </button>


                                    <button 
                                        className="btn btn-outline-danger btn-sm"
                                        onClick={() => deleteTask(task._id)}
                                    >
                                        🗑 Delete
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>
                ))
            }

        </div>

    </div>
)
}

export default TaskList;