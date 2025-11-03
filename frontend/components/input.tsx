"use client"
import { Plus } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

interface InputProps {
  inputValue: string;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleAddTodo: () => void;
  isEditingId?: number | null;
}

export default function Input({ inputValue, handleInputChange, handleAddTodo, isEditingId }: InputProps) {
  return (
    <div className="flex items-center gap-3 justify-center">
      <input
        type="text"
        placeholder="Enter something..."
        className="bg-white/90 text-black w-full px-4 py-3 rounded-xl placeholder-gray-400 outline-none shadow-sm focus:ring-2 focus:ring-[#496DEF] transition"
        value={inputValue}
        onChange={handleInputChange}
      />
      <Link href="#" onClick={handleAddTodo}>
        <button
          className="bg-[#496DEF] cursor-pointer hover:bg-[#3e5ed4] text-white flex items-center gap-2 rounded-xl px-4 py-3 font-medium shadow-md transition"
        >
          {isEditingId ? 'Update' : 'Add'}
          <Plus className="size-5" />
        </button>
      </Link>
    </div>
  );
}
