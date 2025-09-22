import React, { useState } from 'react'
import { useAddTodoMutation } from '../store/api/todoApi'

const AddTodo = () => {
    const [title, setTitle] = useState('')
    const [addTodo, { isLoading }] = useAddTodoMutation()

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!title.trim()) return
        try {
            await addTodo({
                title: title.trim(),
                completed: false,
            }).unwrap()
            setTitle('')
        } catch (error) {
            console.error('Failed to add todo:', error)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="add-todo-form">
            <div className="input-group">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Add a new todo..."
                    className="todo-input"
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={!title.trim() || isLoading}
                    className="add-btn"
                >
                    {isLoading ? 'Adding...' : 'Add'}
                </button>
            </div>
        </form>
    )
}

export default AddTodo
