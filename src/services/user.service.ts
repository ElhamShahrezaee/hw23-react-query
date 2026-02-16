import axios from 'axios';

const API_BASE = 'https://6993a6e2fade7a9ec0f32a90.mockapi.io/api/v1';

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
}

export interface CreateUserPayload {
  name: string;
  email: string;
}

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

export const userService = {
  getUsers: () => api.get<User[]>(`/users`).then((res) => res.data),
  createUser: (payload: CreateUserPayload) =>
    api.post<User>(`/users`, payload).then((res) => res.data),
};
