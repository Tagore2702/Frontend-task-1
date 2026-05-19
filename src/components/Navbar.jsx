import React from 'react'

export default function Navbar({ search, setSearch }) {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <h2>My Todo App</h2>
        <input
          aria-label="Search todos"
          className="search-input"
          placeholder="Search todos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </header>
  )
}
