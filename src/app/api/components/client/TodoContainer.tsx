'use client';

import { useState, useEffect } from 'react';
import AddTodoForm from './AddTodoForm';
import TodoList from './TodoList';
import { Todo } from '@/types/todo';

export default function TodoContainer() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch awal data todos
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await fetch('/api/todos');
        const data = await res.json();
        setTodos(data);
      } catch (error) {
        console.error('Error fetching todos:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTodos();
  }, []);

  // ✅ Add todo (optimistic update)
  const addTodo = async (text: string) => {
    const newTodo: Todo = {
      _id: Math.random().toString(36).substr(2, 9), // temporary ID
      text,
      completed: false,
    };

    // update state dulu
    setTodos((prev) => [newTodo, ...prev]);

    try {
      const res = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const savedTodo = await res.json();

      // replace temporary ID dengan ID dari database
      setTodos((prev) =>
        prev.map((t) => (t._id === newTodo._id ? savedTodo : t))
      );
    } catch (error) {
      console.error('Error adding todo:', error);
      // rollback kalau gagal
      setTodos((prev) => prev.filter((t) => t._id !== newTodo._id));
    }
  };

  // ✅ Toggle todo (optimistic update)
  const toggleTodo = async (id: string, completed: boolean) => {
    setTodos((prev) =>
      prev.map((t) => (t._id === id ? { ...t, completed } : t))
    );

    try {
      await fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed }),
      });
    } catch (error) {
      console.error('Error toggling todo:', error);
      // rollback kalau gagal
      setTodos((prev) =>
        prev.map((t) => (t._id === id ? { ...t, completed: !completed } : t))
      );
    }
  };

  // ✅ Edit todo (optimistic update)
  const editTodo = async (id: string, text: string) => {
    const oldTodo = todos.find((t) => t._id === id);

    setTodos((prev) =>
      prev.map((t) => (t._id === id ? { ...t, text } : t))
    );

    try {
      await fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
    } catch (error) {
      console.error('Error editing todo:', error);
      // rollback kalau gagal
      if (oldTodo) {
        setTodos((prev) =>
          prev.map((t) => (t._id === id ? oldTodo : t))
        );
      }
    }
  };

  // ✅ Delete todo (optimistic update)
  const deleteTodo = async (id: string) => {
    const oldTodos = [...todos];

    setTodos((prev) => prev.filter((t) => t._id !== id));

    try {
      await fetch(`/api/todos/${id}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.error('Error deleting todo:', error);
      // rollback kalau gagal
      setTodos(oldTodos);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto mt-5 px-6 sm:px-0 flex flex-col h-[95vh]">
      <h1 className='text-4xl my-3 font-bold text-center bg-linear-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent'>Simple To Do List </h1>
      <AddTodoForm onAddTodo={addTodo} />
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <TodoList
          todos={todos}
          onToggleTodo={toggleTodo}
          onEditTodo={editTodo}
          onDeleteTodo={deleteTodo}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}