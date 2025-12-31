import { useState } from "react";
import todoApi from "./api/Api";

const CALC_TYPE = ["文法", "単語", "リスニング"];
const initialForm = {
  id: "",
  date: "",
  content: "",
  time: "",
  type: CALC_TYPE[0],
};

const Form = ({ dispatch }) => {
  const [form, setForm] = useState(initialForm);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setErrorMessage("");
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addTodo = (e) => {
    e.preventDefault();
    console.log("追加ボタンクリック");
    const trimmedContent = form.content.trim();
    const hasEmptyField = !form.date || trimmedContent === "" || !form.time || Number(form.time) <= 0 || !form.type;

    if (hasEmptyField) {
      setErrorMessage("全ての項目を入力してください（時間は1以上の数値）。");
      return;
    }

    const { id: _unused, ...rest } = form;
    const payload = {
      ...rest,
      content: trimmedContent,
    };

    todoApi.post(payload).then((data) => {
      dispatch({
        type: "todo/add",
        payload: data,
      });
    });

    setForm(initialForm);
    setErrorMessage("");
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">新しい学習記録</h2>
      <form onSubmit={addTodo} className="space-y-4">
        {errorMessage && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded">{errorMessage}</div>
        )}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">日付</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">内容</label>
          <input
            type="text"
            name="content"
            value={form.content}
            onChange={handleChange}
            placeholder="学習内容を入力"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">時間</label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              name="time"
              value={form.time}
              onChange={handleChange}
              min="0"
              step="0.5"
              placeholder="0"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
            />
            <span className="text-gray-600 font-medium">時間</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">種別</label>
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition bg-white"
          >
            {CALC_TYPE.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          追加
        </button>
      </form>
    </div>
  );
};

export default Form;
