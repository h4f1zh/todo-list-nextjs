// src/app/components/server/TodoPage.tsx
import { Todo } from '@/types/todo';
import AddTodoForm from '../client/AddTodoForm';
import TodoList from '../client/TodoList';

async function getTodos(): Promise<Todo[]> {
  try {
    // Untuk server component, gunakan fetch dengan URL absolut
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const apiUrl = `${baseUrl}/api/todos`;
    
    console.log('Fetching todos from:', apiUrl);
    
    const response = await fetch(apiUrl, {
      cache: 'no-store', // Pastikan tidak caching
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch todos: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('Todos fetched:', data);
    return data;
  } catch (error) {
    console.error('Error fetching todos:', error);
    return [];
  }
}

export default async function TodoPage() {
  const todos = await getTodos();
  console.log('Todos in component:', todos);

  // Server actions
  const addTodo = async (text: string) => {
    'use server';
    
    try {
      const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
      const response = await fetch(`${baseUrl}/api/todos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to add todo');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error adding todo:', error);
      throw error;
    }
  };

  const toggleTodo = async (id: string, completed: boolean) => {
    'use server';
    
    try {
      const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
      const response = await fetch(`${baseUrl}/api/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ completed }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update todo');
      }
    } catch (error) {
      console.error('Error updating todo:', error);
      throw error;
    }
  };

  const editTodo = async (id: string, text: string) => {
    'use server';
    
    try {
      const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
      const response = await fetch(`${baseUrl}/api/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update todo');
      }
    } catch (error) {
      console.error('Error updating todo:', error);
      throw error;
    }
  };

  const deleteTodo = async (id: string) => {
    'use server';
    
    try {
      const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
      const response = await fetch(`${baseUrl}/api/todos/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to delete todo');
      }
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw error;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-2 flex flex-col justify-center items-center">
      <main className="p-8 flex-1 flex flex-col justify-start items-center w-full max-w-2xl bg-white rounded-lg shadow-md my-8">
        <h1 className="m-0 leading-tight text-4xl text-blue-600 text-center">Todo List App</h1>
        <p className="leading-relaxed text-xl text-gray-600 mb-8 text-center">MERN + Next.js Implementation with TypeScript</p>

        <AddTodoForm onAddTodo={addTodo} />
        <TodoList 
          todos={todos} 
          onToggleTodo={toggleTodo}
          onEditTodo={editTodo}
          onDeleteTodo={deleteTodo}
        />
      </main>
    </div>
  );
}