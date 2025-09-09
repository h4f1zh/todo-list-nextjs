// src/app/api/todos/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongoose';
import Todo from '@/app/models/Todo';
import { TodoUpdate } from '@/types/todo';
import mongoose from 'mongoose';

interface Params {
  params: {
    id: string;
  };
}

export async function GET(request: NextRequest, { params }: Params) {
  try {
    const { id } = params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: 'Invalid todo ID' },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const todo = await Todo.findById(id);
    
    if (!todo) {
      return NextResponse.json(
        { message: 'Todo not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      _id: todo._id.toString(),
      text: todo.text,
      completed: todo.completed,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt
    });
  } catch (error) {
    console.error('Error fetching todo:', error);
    return NextResponse.json(
      { message: 'Error fetching todo' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const { id } = params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: 'Invalid todo ID' },
        { status: 400 }
      );
    }

    const updateData: TodoUpdate = await request.json();
    
    // Validate input
    if (updateData.text !== undefined && updateData.text.trim() === '') {
      return NextResponse.json(
        { message: 'Todo text cannot be empty' },
        { status: 400 }
      );
    }

    if (updateData.completed !== undefined && typeof updateData.completed !== 'boolean') {
      return NextResponse.json(
        {message: 'Completed must be a boolean'},
        {status: 400}
      )
    }

    await connectToDatabase();
    
    // Prepare update object
    const updateObject: any = {};
    if (updateData.text !== undefined) updateObject.text = updateData.text.trim();
    if (updateData.completed !== undefined) updateObject.completed = updateData.completed;

    const todo = await Todo.findByIdAndUpdate(
      id,
      updateObject,
      { new: true, runValidators: true }
    );
    
    if (!todo) {
      return NextResponse.json(
        { message: 'Todo not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ 
      message: 'Todo updated successfully',
      todo: {
        _id: todo._id.toString(),
        text: todo.text,
        completed: todo.completed,
        createdAt: todo.createdAt,
        updatedAt: todo.updatedAt
      }
    });
  } catch (error: any) {
    console.error('Error updating todo:', error);
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { message: error.message },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { message: 'Error updating todo' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const { id } = params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: 'Invalid todo ID' },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const todo = await Todo.findByIdAndDelete(id);
    
    if (!todo) {
      return NextResponse.json(
        { message: 'Todo not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: 'Todo deleted successfully' });
  } catch (error) {
    console.error('Error deleting todo:', error);
    return NextResponse.json(
      { message: 'Error deleting todo' },
      { status: 500 }
    );
  }
}