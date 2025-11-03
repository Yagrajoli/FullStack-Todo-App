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
    <>
        <div className='flex items-center gap-4 justify-center' >
            <input type="text" placeholder="Enter Somethings..." className='bg-white text-black w-full px-3 rounded-lg  py-3 placeholder-gray-400 outline-none' value={inputValue} onChange={handleInputChange}/>
            <Link href="#" onClick={handleAddTodo}>
                <button className='bg-[#496DEF] cursor-pointer  text-white flex items-center gap-2 rounded-lg px-3 py-3'>{isEditingId ? 'Update' : 'Add'} <span className=''><Plus /></span></button>
            </Link>
        </div>
    </>
  )
}
