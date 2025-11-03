// create todo item

import prisma from "../db/db.config.js";



export const createTodo = async( req , res) => {

   try {
     const {title,description} = req.body;
        if(!title){
          return res.status(400).json({error: "Title is required"});
        }

        const newTodo = await prisma.todo.create({
            data:{
                title,
                description
            }
        });
        return res.status(201).json({message: "Todo created successfully", todo: newTodo});

   } catch (error) {
       console.error("Error creating todo:", error);
       return res.status(500).json({error: "Internal Server Error"});
   }


}

// get all todo items

export const getTodos = async (req , res) =>{
    try {
        const todos = await prisma.todo.findMany({orderBy:{id:'desc'}});
        return res.status(200).json({todos});
    } catch (error) {
        console.error("Error fetching todos:", error);
        return res.status(500).json({error: "Internal Server Error"});
    }
}

// update todo item

export const updateTodo = async (req , res) =>{
    try {
        const {id} = req.params;
        const {title,description} = req.body;

        const updatedTodo = await prisma.todo.update({
            where:{
                id:Number(id)
            },
            data:{
                title,
                description
            }
        })

        return res.status(200).json({message: "Todo updated successfully", todo: updatedTodo});
    } catch (error) {
        console.error("Error updating todo:", error);
        return res.status(500).json({error: "Internal Server Error"});
    }
}

// delete todo item

export const deleteTodo = async (req ,res) =>{
    try {
        const {id} = req.params;

        await prisma.todo.delete({
            where:{
                id:Number(id)
            }
        })
        return res.status(200).json({message: "Todo deleted successfully"});
    } catch (error) {
        console.error("Error deleting todo:", error);
        return res.status(500).json({error: "Internal Server Error"});
    }
}


// update todo item completion status

export const toggleTodoCompletion  = async ( req , res) =>{
    try {
        const {id} = req.params;
        const {completed} = req.body;

        const updatedTodo = await prisma.todo.update({
            where:{
                id:Number(id)
            },
            data:{
                completed: Boolean(completed)
            }
        });

        return res.status(200).json({message: "Todo completion status updated successfully", todo: updatedTodo});   
    } catch (error) {
        console.error("Error toggling todo completion:", error);
        return res.status(500).json({error: "Internal Server Error"});
    }
}
        

