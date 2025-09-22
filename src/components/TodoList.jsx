import React from 'react'
import { useGetTodosQuery } from '../store/api/todoApi'
import TodoItem from './TodoItem'

const TodoList = () => {
    const { data, error, isLoading, isFetching, } = useGetTodosQuery()

    if (isLoading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Loading todos...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="error">
                <p>Error loading todos: {error.message}</p>
            </div>
        )
    }

    const todos = data?.data || []
    const completedTodos = todos?.filter(todo => todo.completed) || []
    const pendingTodos = todos?.filter(todo => !todo.completed) || []

    return (
        <div className="todo-list">
            {isFetching && <div className="fetching-indicator">Syncing...</div>}

            <div className="todo-stats">
                <span className="stat">
                    Total: {todos?.length || 0}
                </span>
                <span className="stat">
                    Pending: {pendingTodos.length}
                </span>
                <span className="stat">
                    Completed: {completedTodos.length}
                </span>
            </div>

            <div className="todos-section">
                <h3>Pending Tasks</h3>
                {pendingTodos.length === 0 ? (
                    <p className="empty-state">No pending tasks! 🎉</p>
                ) : (
                    <div className="todos">
                        {pendingTodos.map(todo => (
                            <TodoItem key={todo.id} todo={todo} />
                        ))}
                    </div>
                )}
            </div>

            {completedTodos.length > 0 && (
                <div className="todos-section">
                    <h3>Completed Tasks</h3>
                    <div className="todos">
                        {completedTodos.map(todo => (
                            <TodoItem key={todo.id} todo={todo} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

export default TodoList
