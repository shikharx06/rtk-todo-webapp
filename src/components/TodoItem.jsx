import React from 'react'
import { useUpdateTodoMutation, useDeleteTodoMutation } from '../store/api/todoApi'

const TodoItem = ({ todo }) => {
    const [updateTodo, { isLoading: isUpdating }] = useUpdateTodoMutation()
    const [deleteTodo, { isLoading: isDeleting }] = useDeleteTodoMutation()

    const handleToggleComplete = async () => {

        try {
            await updateTodo({
                id: todo.id,
                completed: !todo.completed,
            }).unwrap()
        } catch (error) {
            console.error('Failed to update todo:', error)
        }
    }

    const handleDelete = async () => {
        try {
            await deleteTodo(todo.id).unwrap()
        } catch (error) {
            console.error('Failed to delete todo:', error)
        }
    }

    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <div className="todo-content">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={handleToggleComplete}
                    disabled={isUpdating}
                    className="todo-checkbox"
                />
                <span className={`todo-text ${todo.completed ? 'strikethrough' : ''}`}>
                    {isUpdating ? 'Updating...' : todo.title}
                </span>
            </div>
            <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="delete-btn"
                title="Delete todo"
            >
                {isDeleting ? '...' : '🗑️'}
            </button>
        </div>
    )
}

export default TodoItem
