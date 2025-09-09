export interface Todo {
    _id?: string;
    text: string;
    completed: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface TodoUpdate {
    text?: string;
    completed?: boolean;
}