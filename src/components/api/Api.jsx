const STORAGE_KEY = "todos_demo";

const isProd = import.meta.env.PROD;

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5174";

const loadLocal = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveLocal = (todos) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

const genId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const todoApi = {
  async getAll() {
    if (!isProd) {
      const res = await fetch(`${API_BASE}/todos`);
      if (!res.ok) throw new Error("ローカルAPI取得に失敗しました");
      return res.json();
    }

    return loadLocal();
  },

  async post(payload) {
    if (!isProd) {
      const res = await fetch(`${API_BASE}/todos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("ローカルAPI登録に失敗しました");
      return res.json();
    }

    const todos = loadLocal();
    const newTodo = { ...payload, id: genId() };
    const next = [newTodo, ...todos];
    saveLocal(next);
    return newTodo;
  },

  async delete(id) {
    if (!isProd) {
      const res = await fetch(`${API_BASE}/todos/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("ローカルAPI削除に失敗しました");
      return { id };
    }

    const todos = loadLocal();
    const next = todos.filter((t) => t.id !== id);
    saveLocal(next);
    return { id };
  },
};

export default todoApi;
