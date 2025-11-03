"use client";
import Input from "@/components/input";
import { ChevronDown, ChevronUp, PencilLine, Trash2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import {
  createTodo,
  deleteTodo,
  getTodos,
  handleToggleStatus,
  updateTodo,
} from "@/utils/todo";

interface TodoItem {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

export default function page() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isEditingId, setIsEditingId] = useState<number | null>(null);
  const [description, setDescription] = useState<string>("");
  const [openDescriptionId, setOpenDescriptionId] = useState<number | null>(
    null
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setInputValue(e.target.value);

  const handleAddTodo = async () => {
    if (inputValue.trim() === "" || description.trim() === "") {
      alert("Please enter a todo title and description");
      return;
    }

    if (isEditingId) {
      const updatedTodo = await updateTodo(
        isEditingId,
        inputValue,
        description
      );
      setTodos((prev) =>
        prev.map((t) => (t.id === isEditingId ? updatedTodo.todo : t))
      );
      setIsEditingId(null);
      setInputValue("");
      setDescription("");
      return;
    }

    const newTodo = await createTodo(inputValue, description);
    setTodos((prev) => [...prev, newTodo.todo]);
    setInputValue("");
    setDescription("");
  };

  const handleFetchTodos = async () => {
    try {
      const data = await getTodos();
      setTodos(data.todos);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  useEffect(() => {
    handleFetchTodos();
  }, []);

  const handleUpdateTodo = (id: number) => {
    const todo = todos.find((todo) => todo.id === id);
    if (todo) {
      setInputValue(todo.title);
      setDescription(todo.description);
      setIsEditingId(id);
    }
  };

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
    const toggled = await handleToggleStatus(id, !todo.completed);
    setTodos((prev) => prev.map((t) => (t.id === id ? toggled.todo : t)));
  };

  const toggleDescription = (id: number) => {
    setOpenDescriptionId(openDescriptionId === id ? null : id);
  };

  return (
    <>
      <section
        className="w-full min-h-screen bg-no-repeat bg-cover bg-center px-4 sm:px-0"
        style={{ backgroundImage: "url('/images/bg.svg')" }}
      >
        <h1 className="text-4xl font-extrabold bg-gradient-to-r text-center flex items-center gap-3 justify-center from-[#9173CE] via-[#496DEF] to-[#403C49] bg-clip-text text-transparent py-12 tracking-tight">
          TODO APP
          <span>
            <PencilLine className="text-[#496DEF]" size={30} />
          </span>
        </h1>

        <div className="max-w-xl mx-auto bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-xl">
          {/* Input Section */}
          <Input
            inputValue={inputValue}
            handleInputChange={handleInputChange}
            handleAddTodo={handleAddTodo}
            isEditingId={isEditingId}
          />

          {/* Description Input */}
          <div className="mt-4">
            <textarea
              className="w-full p-3 bg-white/90 text-black outline-none rounded-xl shadow-sm placeholder-gray-400 focus:ring-2 focus:ring-[#496DEF] transition"
              placeholder="Write a short description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          {/* Todo List */}
          <div className="mt-10">
            <h2 className="uppercase font-bold text-lg text-white mb-4 tracking-wide">
              List of Todos
            </h2>

            <div className="space-y-4 pb-12">
              {todos.map((items) => (
                <div
                  key={items.id}
                  className="bg-white text-black flex flex-col sm:flex-row sm:items-center sm:justify-between px-5 py-4 rounded-2xl shadow-md transition hover:shadow-lg"
                >
                  <div className="flex-1">
                    <h2
                      className={`font-semibold text-lg ${
                        items.completed ? "line-through text-gray-500" : ""
                      }`}
                    >
                      {items.title}
                    </h2>
                    <div
                      className="transition-all duration-300 ease-in-out overflow-hidden"
                      style={{
                        maxHeight:
                          openDescriptionId === items.id ? "100px" : "0",
                        paddingTop:
                          openDescriptionId === items.id ? "8px" : "0",
                        paddingBottom:
                          openDescriptionId === items.id ? "8px" : "0",
                      }}
                    >
                      <p className="text-sm text-gray-600">
                        {items.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mt-3 sm:mt-0">
                    <input
                      title="checkbox"
                      type="checkbox"
                      checked={items.completed}
                      onChange={() => handleToggle(items.id)}
                      className="size-6 cursor-pointer accent-[#496DEF]"
                    />
                    <PencilLine
                      className="bg-[#496DEF]/20 hover:bg-[#496DEF]/40 text-[#496DEF] cursor-pointer p-2 size-8 rounded-xl transition"
                      onClick={() => handleUpdateTodo(items.id)}
                    />
                    <Trash2
                      className="bg-red-500/20 hover:bg-red-500/40 text-red-500 cursor-pointer p-2 size-8 rounded-xl transition"
                      onClick={() => handleDeleteTodo(items.id)}
                    />
                    {openDescriptionId === items.id ? (
                      <ChevronUp
                        className="cursor-pointer text-[#496DEF] hover:scale-110 transition"
                        onClick={() => toggleDescription(items.id)}
                      />
                    ) : (
                      <ChevronDown
                        className="cursor-pointer text-[#496DEF] hover:scale-110 transition"
                        onClick={() => toggleDescription(items.id)}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
