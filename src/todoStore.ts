import { Store } from '@tanstack/react-store'
import api from './api/todoApi'

export interface Todo {
  _id: string
  text: string
  completed: boolean
  createdAt: string
  updatedAt: string
}

export interface TodoState {
  todos: Todo[]
  loading: boolean
  error: string | null
}

const initialState: TodoState = {
  todos: [],
  loading: false,
  error: null,
}

export const todoStore = new Store<TodoState>(initialState)

// Fetch all todos from backend
export const fetchTodos = async () => {
  try {
    todoStore.setState((state) => ({ ...state, loading: true, error: null }))
    const todos = await api.getTodos()
    todoStore.setState({ todos, loading: false, error: null })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch todos'
    todoStore.setState((state) => ({ ...state, loading: false, error: errorMessage }))
    console.error('Error fetching todos:', error)
  }
}

// Add new todo
export const addTodo = async (text: string) => {
  try {
    todoStore.setState((state) => ({ ...state, loading: true, error: null }))
    const newTodo = await api.createTodo(text)
    todoStore.setState((state) => ({
      todos: [newTodo, ...state.todos],
      loading: false,
      error: null,
    }))
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to add todo'
    todoStore.setState((state) => ({ ...state, loading: false, error: errorMessage }))
    console.error('Error adding todo:', error)
  }
}

// Toggle todo completion
export const toggleTodo = async (id: string) => {
  try {
    const todo = todoStore.state.todos.find((t) => t._id === id)
    if (!todo) return

    const updatedTodo = await api.updateTodo(id, { completed: !todo.completed })
    todoStore.setState((state) => ({
      ...state,
      todos: state.todos.map((t) => (t._id === id ? updatedTodo : t)),
    }))
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to update todo'
    todoStore.setState((state) => ({ ...state, error: errorMessage }))
    console.error('Error toggling todo:', error)
  }
}

// Delete todo
export const deleteTodo = async (id: string) => {
  try {
    await api.deleteTodo(id)
    todoStore.setState((state) => ({
      ...state,
      todos: state.todos.filter((todo) => todo._id !== id),
    }))
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to delete todo'
    todoStore.setState((state) => ({ ...state, error: errorMessage }))
    console.error('Error deleting todo:', error)
  }
}
