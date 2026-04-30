import { useState, useEffect } from "react";
import "../css/todolist.css";

function Todolist() {
  const [task, setTask] = useState("");
  const [listed, setlisted] = useState(() => {
    const getListed = localStorage.getItem("listedStorege");
    return getListed ? JSON.parse(getListed) : [];
  });

  useEffect(() => {
    localStorage.setItem("listedStorege", JSON.stringify(listed));
  }, [listed]);

  const handleTask = (task) => {
    if (task === "") return;

    const inListed = listed.some(
      (t) => t.text.toLowerCase() === task.toLowerCase()
    );

    if (inListed) {
      alert("Такая задача уже есть!");
      setTask("");
      return;
    }

    setlisted([
      ...listed,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  const deleteTask = (id) => {
    setlisted((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTask = (id) => {
    setlisted((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // clearAllTask
  const handleClearTask = () => {
    localStorage.removeItem("listedStorege");
    setlisted([]);
  };

  const completedCount = listed.filter((t) => t.completed).length;
  const progress = listed.length
    ? Math.round((completedCount / listed.length) * 100)
    : 0;

  return (
    <div className="wrapper-list">
      <h3 className="title-list">Список дел </h3>
      {listed.length > 0 && (
        <div className="wrapper-tasks">
          <span>Задачи: {listed.length}</span>
          <button onClick={handleClearTask} className="btn-clear">
            Очистить
          </button>
        </div>
      )}
      <div className="wrapper-progres-bar">
        <div className="wrapper-progresbar">
          <div style={{ width: `${progress}%` }} className="progresbar"></div>
        </div>
        <span className="procent">{progress}%</span>
      </div>
      <div className="wrapper-input">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          type="text"
          className="textValue"
          placeholder="Введите задачу..."
        />
        <button onClick={() => handleTask(task)} className="btn-add-task">
          Добавить
        </button>
      </div>
      <ul className="list">
        {listed.map((tasked) => (
          <li
            onClick={() => toggleTask(tasked.id)}
            key={tasked.id}
            className={!tasked.completed ? "task" : "task active"}
          >
            <label className="checkbox">
              <input
                type="checkbox"
                checked={tasked.completed}
                onChange={() => toggleTask(tasked.id)}
              />
              <span className="checkmark"></span>
              <span
                className={!tasked.completed ? "text-task" : "text-task active"}
              >
                {tasked.text}
              </span>
            </label>
            <button
              onClick={() => deleteTask(tasked.id)}
              className="btn-delete"
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todolist;
