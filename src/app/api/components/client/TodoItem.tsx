// src/app/components/client/TodoItem.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Todo } from '@/types/todo';
import Image from 'next/image';

interface TodoItemProps {
  todo: Todo;
  onToggleTodo: (id: string, completed: boolean) => Promise<void>;
  onEditTodo: (id: string, text: string) => Promise<void>;
  onDeleteTodo: (id: string) => Promise<void>;
}

export default function TodoItem({ todo, onToggleTodo, onEditTodo, onDeleteTodo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter()

  const handleToggle = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      await onToggleTodo(todo._id!, !todo.completed);
      router.refresh();
    } catch (error) {
      console.error('Error toggling todo:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!editText.trim() || isLoading) return;
    setIsLoading(true);
    try {
      await onEditTodo(todo._id!, editText);
      setIsEditing(false);
      router.refresh();
    } catch (error) {
      console.error('Error editing todo:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      await onDeleteTodo(todo._id!);
      router.refresh()
    } catch (error) {
      console.error('Error deleting todo:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const cancelEdit = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className="my-2 flex items-center dark:text-white border-2 px-1 py-1 rounded-2xl cursor-pointer">
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          className="text-xl flex-1 decoration-0"
          disabled={isLoading}
        />
        <button 
          onClick={handleEdit} 
          className="px-2 py-2 rounded-xl mx-2 w-11 bg-white hover:bg-green-400"
          disabled={isLoading || !editText.trim()}
        >
          <Image src='/image/edit-check.png' alt='edit-check' width={50} height={50} />
        </button>
        <button 
          onClick={cancelEdit} 
          className="px-2 py-2 rounded-xl w-11 bg-white hover:bg-red-500"
          disabled={isLoading}
        >
          <Image src='/image/edit-x.png' alt='edit-x' width={50} height={50} />
        </button>
      </li>
    );
  }

  return (
    <li className="my-2 flex items-center dark:text-white border-2 px-1 py-1 rounded-2xl cursor-pointer" onClick={handleToggle}>
      {todo.completed && (
        <Image src='/image/check.png' alt='check' width={24} height={24} className='mr-3' />
      )}
      {/* <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        className="mr-3"
        disabled={isLoading}
      /> */}
      <span
        className={`flex-1 text-xl ${todo.completed ? `completed line-through` : 'text-gray-800 dark:text-white'}`}
      >
        {todo.text}
      </span>
      {!todo.completed && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsEditing(true)
          }}
          className="px-2 py-2 rounded-xl mx-2 w-11 bg-white hover:bg-orange-400"
          disabled={isLoading}
        >
          <Image src='/image/pen.png' alt='pen' width={100} height={100} />
        </button>
      )}  
      <button
        onClick={handleDelete}
        className="px-2 py-2 rounded-xl bg-white w-11 hover:bg-red-600"
        disabled={isLoading}
      >
        <Image src='/image/trash-can.png' alt='trash-can' width={100} height={100} />
      </button>
    </li>
  );
}