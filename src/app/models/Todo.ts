// src/app/models/Todo.ts
import { Schema, model, models } from 'mongoose';

const TodoSchema = new Schema({
  text: {
    type: String,
    required: [true, 'Todo text is required'],
    trim: true,
    maxlength: [200, 'Todo text cannot be more than 200 characters']
  },
  completed: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Create index for better performance
TodoSchema.index({ createdAt: -1 });

export default models.Todo || model('Todo', TodoSchema);