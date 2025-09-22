import React from 'react'
import { Provider } from 'react-redux'
import { store } from './store/store'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'
import './App.css'

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <header className="app-header">
          <h1>📝 Todo App with RTK Query</h1>
          <p>Manage your tasks efficiently with Redux Toolkit Query</p>
        </header>

        <main className="app-main">
          <AddTodo />
          <TodoList />
        </main>

        <footer className="app-footer">
          <p>Built with React, Redux Toolkit, and RTK Query</p>
        </footer>
      </div>
    </Provider>
  )
}

export default App