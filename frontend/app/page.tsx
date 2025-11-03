"use client"
import Input from '@/components/input'
import { PencilLine, Trash2 } from 'lucide-react'
import React, { useEffect, useState } from 'react'

import { createTodo, deleteTodo, getTodos, handleToggleStatus, updateTodo } from '@/utils/todo'


interface TodoItem {
  id: number;
  title: string;
  completed: boolean;
}

export default function page() {
  // console.log(process.env.API_URI)

  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isEditingId, setIsEditingId] = useState<number | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    // console.log(e.target.value)
  };

  const handleAddTodo = async () => {
    if(inputValue.trim() === '') return;

    if(isEditingId){
      const updatedTodo = await updateTodo(isEditingId, inputValue);
      setTodos((prev) =>
        prev.map((t) => (t.id === isEditingId ? updatedTodo.todo : t))
      );
      setIsEditingId(null);
      setInputValue('');
      // window.location.reload();
      return;
    }


    const newTodo = await createTodo(inputValue);
    setTodos(prev => [...prev, newTodo.todo]);
    setInputValue('');  
    // window.location.reload();
  };

  const handleFetchTodos = async () => {
    try {
      const data = await getTodos();
      // console.log("todo",data.todos)
      setTodos(data.todos);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  useEffect(() => {
    handleFetchTodos();
  }, []);

  const handleUpdateTodo = (id:number) => {
      const todo = todos.find(todo => todo.id === id);
      if(todo){
        setInputValue(todo.title);
        setIsEditingId(id);
      }
    
  }

  const handleDeleteTodo = async (id: number) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };


  const handleToggle = async (id: number) => {
    const todo = todos.find((t) => t.id === id)!;
    // console.log("todo",todo)
    const toggled = await handleToggleStatus(id, !todo.completed);
    setTodos((prev)=> prev.map((t)=> t.id === id ? toggled.todo : t));
  };

  return (
    <>
      <section className='w-full h-screen overflow-hidden bg-no-repeat bg-cover' style={{backgroundImage:"url('/images/bg.svg')"}}>
        <h1 className='text-4xl font-bold bg-gradient-to-r text-center flex items-center gap-4 justify-center  from-[#9173CE] via-[#496DEF] to-[#403C49] bg-clip-text text-transparent py-12'> TODO APP   <span><PencilLine className='text-[#496DEF] ' size={30} /></span> </h1>
        
        {/* outer div */}
        <div className='max-w-xl mx-auto'>
          <Input 
            inputValue={inputValue}
            handleInputChange={handleInputChange}
            handleAddTodo={handleAddTodo}
            isEditingId={isEditingId}
          />

          <div>

            <h2 className='uppercase font-bold text-lg mt-8'>List Of Todo</h2>
            {/* List items will go here */}
            <div className='overflow-y-scroll max-h-[450px] pr-2'>
              {
              todos.map((items)=>(

                <div key={items.id} className='bg-white  text-black flex items-center justify-between px-4 py-3 rounded-lg mt-4'>
                  <h2 className={`${items.completed ? 'line-through text-gray-500' : ''}`}>{items.title}</h2>
                  <div className='flex items-center  gap-4'>
                    <input title='checkbox' type="checkbox" checked={items.completed} onChange={()=>handleToggle(items.id)} className='size-9 cursor-pointer' />
                    <PencilLine className='bg-[#4c00ff6f] cursor-pointer text-black px-2 size-9 rounded' onClick={() => handleUpdateTodo(items.id)}/>
                    <Trash2 className='bg-[#4c00ff6f] cursor-pointer text-black px-2 size-9 rounded' onClick={()=>handleDeleteTodo(items.id)}/>
                  </div>
                </div>
              ))
            }
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
