import React from 'react'

export default function TodoList({ todos, onDelete }) {
  if (!todos || todos.length === 0) {
    return <p className="empty">No todos to show.</p>
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className="todo-item">
          <span className="todo-title">{todo.title}</span>
          <button className="delete-btn" onClick={() => onDelete(todo.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  )
}
