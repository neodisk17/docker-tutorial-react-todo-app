import { useState, useEffect } from 'react'
import { useStore } from '@tanstack/react-store'
import { todoStore, fetchTodos, addTodo, toggleTodo, deleteTodo } from './todoStore'
import './App.css'

function App() {
  const [inputValue, setInputValue] = useState('')
  const todos = useStore(todoStore, (state) => state.todos)
  const loading = useStore(todoStore, (state) => state.loading)
  const error = useStore(todoStore, (state) => state.error)

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos()
  }, [])

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (inputValue.trim()) {
      await addTodo(inputValue.trim())
      setInputValue('')
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
      <h1>Todo App with TanStack Store</h1>

      {error && (
        <div
          style={{
            padding: '1rem',
            marginBottom: '1rem',
            backgroundColor: '#ffebee',
            color: '#c62828',
            borderRadius: '4px',
          }}
        >
          Error: {error}
        </div>
      )}

      <form onSubmit={handleAddTodo} style={{ marginBottom: '2rem' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a new todo..."
          disabled={loading}
          style={{
            padding: '0.5rem',
            fontSize: '1rem',
            width: '70%',
            marginRight: '0.5rem',
          }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '0.5rem 1rem',
            fontSize: '1rem',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1,
          }}
        >
          {loading ? 'Loading...' : 'Add Todo'}
        </button>
      </form>

      <div>
        {loading && todos.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888' }}>Loading todos...</p>
        ) : todos.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888' }}>
            No todos yet. Add one above!
          </p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {todos.map((todo) => (
              <li
                key={todo._id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.75rem',
                  marginBottom: '0.5rem',
                  backgroundColor: '#f5f5f5',
                  borderRadius: '4px',
                }}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo._id)}
                  style={{ marginRight: '1rem', cursor: 'pointer' }}
                />
                <span
                  style={{
                    flex: 1,
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? '#888' : '#000',
                  }}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo._id)}
                  style={{
                    padding: '0.25rem 0.75rem',
                    cursor: 'pointer',
                    backgroundColor: '#ff4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ marginTop: '2rem', textAlign: 'center', color: '#666' }}>
        <p>Total: {todos.length} | Completed: {todos.filter(t => t.completed).length}</p>
      </div>
    </div>
  )
}

export default App
