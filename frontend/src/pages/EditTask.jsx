import {useState,useEffect} from "react";
import {useNavigate, useParams} from "react-router-dom";
import API from "../api/api";

function EditTask(){

    const {id} = useParams();
    const navigate = useNavigate();

    const [task,setTask]=useState({
        title:"",
        description:""
    });


    useEffect(()=>{

        const getTask = async()=>{

            try{
                const res = await API.get("/tasks");

                const found = res.data.data.find(
                    (task)=>task._id === id
                );

                if(found){
                    setTask(found);
                }

            }catch(error){
                console.log(error);
            }

        }

        getTask();

    },[id]);



    const updateTask = async()=>{

        try{

            await API.put(`/tasks/${id}`,task);

            alert("Task Updated Successfully");

            navigate("/");

        }
        catch(error){
            console.log(error);
        }

    };


    return(

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <div className="card shadow-lg border-0 rounded-4">

                        <div className="card-header bg-primary text-white text-center rounded-top-4">
                            <h2 className="mb-0">
                                ✏️ Edit Task
                            </h2>
                        </div>


                        <div className="card-body p-4">


                            <label className="form-label fw-bold">
                                Task Title
                            </label>

                            <input
                                type="text"
                                className="form-control mb-3"
                                value={task.title}
                                onChange={(e)=>setTask({
                                    ...task,
                                    title:e.target.value
                                })}
                            />


                            <label className="form-label fw-bold">
                                Description
                            </label>


                            <textarea
                                className="form-control mb-4"
                                rows="5"
                                value={task.description}
                                onChange={(e)=>setTask({
                                    ...task,
                                    description:e.target.value
                                })}
                            />


                            <div className="d-flex justify-content-between">

                                <button
                                    className="btn btn-secondary px-4"
                                    onClick={()=>navigate("/")}
                                >
                                    Back
                                </button>


                                <button
                                    className="btn btn-success px-4"
                                    onClick={updateTask}
                                >
                                    Update Task
                                </button>

                            </div>


                        </div>

                    </div>

                </div>

            </div>

        </div>

    )

}

export default EditTask;