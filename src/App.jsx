import React, { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
  const [todos, setTodos] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    // fetch initial todos from API
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then((res) => res.json())
      .then((data) => {
        const englishSamples = [
          'Buy groceries',
          'Walk the dog',
          'Call mom',
          'Exercise for 30 minutes',
          'Read a book',
          'Pay bills',
          'Clean the house',
          'Finish homework',
          'Prepare dinner',
          'Send emails',
        ]
        const mapped = data.map((item, i) => ({
          ...item,
          title: englishSamples[i % englishSamples.length],
        }))
        setTodos(mapped)
      })
      .catch((err) => console.error('Failed to fetch todos', err))
  }, [])

  const addTodo = (title) => {
    if (!title || !title.trim()) return
    const newTodo = { id: Date.now(), title: title.trim(), completed: false }
    setTodos((prev) => [newTodo, ...prev])
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
    // optional: call DELETE on API (jsonplaceholder won't persist deletes)
    // fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, { method: 'DELETE' })
  }

  const filtered = todos.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="app-root">
      <Navbar search={search} setSearch={setSearch} />
      <main className="container">
        <h1>My Todo App</h1>
        <TodoForm onAdd={addTodo} />
        <TodoList todos={filtered} onDelete={deleteTodo} />
      </main>
    </div>
  )
}

export default App
