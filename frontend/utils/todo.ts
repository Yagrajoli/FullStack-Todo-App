import axiosInstance from "./AxiosInstance";

const createTodo = async (title: string, description: string) => {
  try {
    const response = await axiosInstance.post("/createTodo", { title, description });
    return response.data;
  }
    catch (error) {     
    console.error("Error creating todo:", error);
    throw error;
  }     
};

const getTodos = async () => {
  try {
    const response = await axiosInstance.get("/getTodos");  
    return response.data;
  } catch (error) {
    console.error("Error fetching todos:", error);
    throw error;
  }
};

const updateTodo = async (id: number, title:string, description:string) => {
  try {
    const response = await axiosInstance.put(`/updateTodo/${id}`, { title, description });
    return response.data;
    } catch (error) {
    console.error("Error updating todo:", error);
    throw error;
  }
};

const deleteTodo = async (id: number) => {
  try {
    const response = await axiosInstance.delete(`/deleteTodo/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting todo:", error);
    throw error;
  }
};  

const handleToggleStatus = async (id : number, completed: boolean) => {
  try {
    const response = await axiosInstance.patch(`/toggleTodoCompletion/${id}`, { completed });
    return response.data;

  } catch (error) {
    console.error("Error toggling todo status:", error);
    throw error;
  }
}

export { createTodo, getTodos, updateTodo, deleteTodo, handleToggleStatus };