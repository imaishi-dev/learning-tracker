import todoApi from "./api/Api";

const TodoList = ({ todos = [], dispatch }) => {
  const todoItems = Array.isArray(todos) ? todos : [];
  const deleteTodo = (todo) => {
    todoApi.delete(todo).then(() => {
      dispatch({
        type: "todo/delete",
        payload: todo,
      });
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        学習記録一覧
        <span className="ml-2 text-sm font-normal text-gray-500">({todoItems.length}件)</span>
      </h2>
      {todoItems.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">まだ記録がありません</p>
          <p className="text-sm mt-2">左側のフォームから追加してください</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {todoItems.map((todo, index) => (
            <li
              key={todo.id || `todo-${index}`}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-gray-50"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-indigo-600 bg-indigo-100 px-2 py-1 rounded">
                      {todo.type || "なし"}
                    </span>
                    <span className="text-xs text-gray-500">ID: {todo.id}</span>
                  </div>
                  <div className="space-y-1 text-sm text-gray-700">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500 w-16">日付:</span>
                      <span className="font-medium">
                        {todo.date ? new Date(todo.date).toLocaleDateString("ja-JP") : "なし"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500 w-16">内容:</span>
                      <span className="font-medium">{todo.content || "なし"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500 w-16">時間:</span>
                      <span className="font-medium text-indigo-600">{todo.time ? `${todo.time}時間` : "なし"}</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    deleteTodo(todo);
                  }}
                  className="ml-4 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 shadow-sm hover:shadow-md text-sm"
                >
                  削除
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
export default TodoList;
