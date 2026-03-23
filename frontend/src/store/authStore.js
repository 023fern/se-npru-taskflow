import { create } from "zustand";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

const useAuthStore = create((set) => ({
  user: null,
  loading: false,

  login: async (data) => {
    const res = await axios.post(`${API}/auth/login`, data);

    localStorage.setItem("token", res.data.token);

    set({
      user: res.data.user,
    });
  },

  register: async (data) => {
    await axios.post(`${API}/auth/register`, data);
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ user: null });
  },
}));

export default useAuthStore;
