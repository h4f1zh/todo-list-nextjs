// src/app/api/todos/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongoose';
import Todo from '@/app/models/Todo';

export async function GET() {
  try {
    await connectToDatabase();
    
    // Gunakan .exec() untuk mendapatkan promise yang benar
    const todos = await Todo.find({}).sort({ createdAt: -1 }).exec();
    
    // Convert to plain objects
    const todosArray = todos.map(todo => ({
      _id: todo._id.toString(),
      text: todo.text,
      completed: todo.completed,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt
    }));
    
    return NextResponse.json(todosArray);
  } catch (error) {
    console.error('Error fetching todos:', error);
    return NextResponse.json(
      { message: 'Error fetching todos', error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { text, completed = false } = await request.json();
    
    if (!text || text.trim() === '') {
      return NextResponse.json(
        { message: 'Todo text is required' },
        { status: 400 }
      );
    }

    if (typeof completed !== 'boolean') {
      return NextResponse.json(
        {message: 'Completed must be a boolean'},
        {status: 400}
      );
    }

    await connectToDatabase();
    const newTodo = new Todo({
      text: text.trim(),
      completed
    });

    const savedTodo = await newTodo.save();
    
    // Kembalikan response yang sesuai
    return NextResponse.json({
      _id: savedTodo._id.toString(),
      text: savedTodo.text,
      completed: savedTodo.completed,
      createdAt: savedTodo.createdAt,
      updatedAt: savedTodo.updatedAt
    }, { status: 201 });
  } catch (error: any) {
    console.error('Error creating todo:', error);
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { message: error.message },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { message: 'Error creating todo', error: error.message },
      { status: 500 }
    );
  }
}