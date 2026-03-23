import { create } from "zustand";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

const useTaskStore = create((set) => ({
  tasks: [],

  fetchTasks: async () => {
    const token = localStorage.getItem("token");

    const res = await axios.get(`${API}/tasks`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    set({
      tasks: res.data,
    });
  },

  createTask: async (data) => {
    const token = localStorage.getItem("token");

    await axios.post(`${API}/tasks`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  deleteTask: async (id) => {
    const token = localStorage.getItem("token");

    await axios.delete(`${API}/tasks/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  updateTask: async (id, data) => {
    const token = localStorage.getItem("token");

    await axios.put(`${API}/tasks/${id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
}));

export default useTaskStore;
