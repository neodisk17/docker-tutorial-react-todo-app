import type { Todo } from '../todoStore';
import apiClient from './axiosInterceptor';

export const api = {
  // Get all todos
  getTodos: async (): Promise<Todo[]> => {
    const response = await apiClient.get<Todo[]>('/todos');
    return response.data;
  },

  // Get single todo
  getTodoById: async (id: string): Promise<Todo> => {
    const response = await apiClient.get<Todo>(`/todos/${id}`);
    return response.data;
  },

  // Create new todo
  createTodo: async (text: string): Promise<Todo> => {
    const response = await apiClient.post<Todo>('/todos', { text });
    return response.data;
  },

  // Update todo
  updateTodo: async (id: string, data: { text?: string; completed?: boolean }): Promise<Todo> => {
    const response = await apiClient.put<Todo>(`/todos/${id}`, data);
    return response.data;
  },

  // Delete todo
  deleteTodo: async (id: string): Promise<void> => {
    await apiClient.delete(`/todos/${id}`);
  },
};

export default api;
