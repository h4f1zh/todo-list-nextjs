// src/app/components/client/TodoList.tsx
'use client';

import { Todo } from '@/types/todo';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggleTodo: (id: string, completed: boolean) => Promise<void>;
  onEditTodo: (id: string, text: string) => Promise<void>;
  onDeleteTodo: (id: string) => Promise<void>;
  isLoading?: boolean;
}

export default function TodoList({ 
  todos, 
  onToggleTodo, 
  onEditTodo, 
  onDeleteTodo, 
  isLoading = false 
}: TodoListProps) {
  console.log('TodoList received todos:', todos);

  if (isLoading) {
    return <p className="text-center text-gray-500 py-8">Loading todos...</p>;
  }

  if (!todos || todos.length === 0) {
    return <p className="text-center text-gray-500 py-8">No todos yet. Add one above!</p>;
  }

  const sortedTodos = [...todos].sort((a, b) => {
    if (a.completed === b.completed) return 0;
    return a.completed ? 1 : -1;
  })

  return (
    <ul className="w-full mb-10">
      {sortedTodos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onEditTodo={onEditTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  );
}