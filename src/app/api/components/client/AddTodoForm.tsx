// src/app/components/client/AddTodoForm.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface AddTodoFormProps {
  onAddTodo: (text: string) => Promise<void>;
}

export default function AddTodoForm({ onAddTodo }: AddTodoFormProps) {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    
    try {
      await onAddTodo(text);
      setText('');
      router.refresh();
    } catch (error: any) {
      console.error('Error adding todo:', error);
      setError(error.message || 'Failed to add todo');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full mb-8">
      <form onSubmit={handleSubmit} className="flex w-full gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new todo..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          disabled={isLoading}
        />
        <button 
          type="submit" 
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-900 transition-colors"
          disabled={isLoading || !text.trim()}
        >
          {isLoading ? 'Adding...' : 'Add'}
        </button>
      </form>
      
      {error && (
        <div className="mt-2 p-2 bg-red-100 border border-red-400 text-red-700 rounded-md">
          Error: {error}
        </div>
      )}
    </div>
  );
}