import { useState } from "react";
import "./App.css";

function App() {
  const [lists, setList] = useState([]);
  const [completeLists, setCompleteList] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // 入力値更新
  const changeValue = (e) => {
    setInputValue(e.target.value);
  };

  // タスク追加
  const handleAdd = () => {
    if (inputValue.trim() === "") return; // 空は追加しない

    const newTask = {
      id: crypto.randomUUID(), // 一意のIDを生成
      text: inputValue,
    };

    setList([...lists, newTask]);
    setInputValue("");
  };

  // タスク完了 → 完了リストへ移動
  const handleComplete = (id) => {
    const target = lists.find((task) => task.id === id);
    setList(lists.filter((task) => task.id !== id));
    setCompleteList([...completeLists, target]);
  };

  // タスク未完了に戻す → 未完了リストへ移動
  const handleInComplete = (id) => {
    const target = completeLists.find((task) => task.id === id);
    setCompleteList(completeLists.filter((task) => task.id !== id));
    setList([...lists, target]);
  };

  const inCompleteCount = lists.length;
  const completeCount = completeLists.length;

  return (
    <>
      <div className="max-w-96 m-auto">
        <div className="text-center mt-5 font-bold">
          未完了：{inCompleteCount} 件 / 完了：{completeCount} 件
        </div>
        <div className="text-center">
          {/* タスク追加 */}
          <div className="mt-3">
            <input
              className="border border-black rounded-sm px-2 py-1"
              type="text"
              value={inputValue}
              onChange={changeValue}
              placeholder="タスクを入力"
            />
            <button
              onClick={handleAdd}
              className="ml-2 border border-black rounded-sm px-2 py-1"
            >
              作成
            </button>
          </div>
        </div>

        {/* 未完了のタスク */}
        <div className="border rounded-md my-5 px-5 py-3">
          <p className="font-bold">未完了のタスク</p>
          {lists.length === 0 ? (
            <p className="text-gray-500">タスクなし</p>
          ) : (
            lists.map((task) => (
              <div key={task.id} className="flex items-center my-2">
                <li className="list-none">{task.text}</li>
                <button
                  onClick={() => handleComplete(task.id)}
                  className="ml-3 border border-black rounded-sm px-2 py-1"
                >
                  完了
                </button>
              </div>
            ))
          )}
        </div>

        {/* 完了したタスク */}
        <div className="border rounded-md my-5 px-5 py-3">
          <p className="font-bold">完了のタスク</p>
          {completeLists.length === 0 ? (
            <p className="text-gray-500">完了タスクなし</p>
          ) : (
            completeLists.map((task) => (
              <div key={task.id} className="flex items-center my-2">
                <li className="list-none text-gray-500 line-through">
                  {task.text}
                </li>
                <button
                  onClick={() => handleInComplete(task.id)}
                  className="ml-3 border border-black rounded-sm px-2 py-1"
                >
                  未完了に戻す
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default App;
