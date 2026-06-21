const express = require('express');
const router = express.Router();


console.log("task route is working");

//post
const Task = require('../models/task');
router.post("/", async (req,res)=>{
    try{
        const task = await Task.create(req.body);
        res.status(201).json({
            success: true,
            data: task
        });
    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
});


// GET
router.get("/", async (req, res) => {
    try {
        const tasks = await Task.find();

        res.status(200).json({
            success: true,
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// UPDATE 
router.put("/:id", async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// DELETE 
router.delete("/:id", async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Task deleted"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


module.exports = router;