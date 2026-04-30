import "../css/students.css";

import { useState } from "react";

// У вас есть список студентов и их оценок по различным предметам. Вам нужно написать несколько функций, которые помогут управлять этим списком и анализировать данные.

// Дано:
// Список студентов представлен в виде массива объектов. Каждый объект содержит имя студента и его оценки по различным предметам. Например:
// const students = [
//   { name: "Alice", grades: { math: 85, english: 92, history: 78 } },
//   { name: "Bob", grades: { math: 90, english: 80, history: 85 } },
//   { name: "Charlie", grades: { math: 72, english: 88, history: 95 } },
//   { name: "David", grades: { math: 95, english: 91, history: 89 } },
//   { name: "Eva", grades: { math: 87, english: 94, history: 76 } },
// ];

// Задание:

// 1. Функция `getAverageGrade(subject)`**: принимает название предмета (например, `"math"`) и возвращает среднюю оценку по этому предмету для всех студентов.

// 2. Функция `getTopStudent(subject)`**: принимает название предмета и возвращает имя студента с самой высокой оценкой по этому предмету.

// 3. Функция getStudentReport(studentName)`**: принимает имя студента и возвращает строку с его средними оценками по всем предметам в формате: `"Alice: math - 85, english - 92, history - 78". Если студент не найден, функция должна вернуть строку "Student not found".

// Пример выполнения:
// иском студентов

// У вас есть список студентов и их оценок по различным предметам. Вам нужно написать несколько функций, которые помогут управлять этим списком и анализировать данные.

const students = [
  { id: 1, name: "Alice", grades: { math: 85, english: 92, history: 78 } },
  { id: 2, name: "Bob", grades: { math: 90, english: 80, history: 85 } },
  { id: 3, name: "Charlie", grades: { math: 72, english: 88, history: 95 } },
  { id: 4, name: "David", grades: { math: 95, english: 91, history: 89 } },
  { id: 5, name: "Eva", grades: { math: 87, english: 94, history: 76 } },
];

function Students() {
  const [result, setResult] = useState([]);
  const [resReport, setResReport] = useState("");
  const [input, setInput] = useState("");

  // 1)
  const getAverageGrade = (subject) => {
    setResult([]);
    setResReport("");

    const data = students.map((s) => ({
      id: s.id,
      name: s.name,
      grades: s.grades[subject],
      subject: subject,
    }));

    setResult(data);
  };

  // 2)
  const getTopStudent = (subject) => {
    setResult([]);
    setResReport("");

    const top = students.reduce((best, current) => {
      return current.grades[subject] > best.grades[subject] ? current : best;
    });

    const data = {
      id: top.id,
      name: top.name,
      grades: top.grades[subject],
      subject: subject,
    };

    setResult((prev) => [...prev, data]);
  };

  // 3)
  const getStudentReport = (studentName) => {
    setResult([]);

    const student = students.find(
      (s) => s.name.toLowerCase() === studentName.toLowerCase()
    );

    if (!student) {
      setResReport(`Student not found`);
      return;
    }

    const report = Object.entries(student.grades)
      .map(([subject, grades]) => `${subject}: ${grades}`)
      .join(" ");

    setResReport(`${student.name} ${report}`);

    setInput("");
  };

  return (
    <div className=" bg-gray-200 w-full">
      <h1 className="text-[20px] text-blue-400 text-center">Students</h1>
      <div className="flex items-center justify-end gap-3 p-5">
        <select
          className="bg-blue-400 text-gray-50 rounded-[3px]"
          onChange={(e) => getAverageGrade(e.target.value)}
        >
          <option value="math">Math</option>
          <option value="english">English</option>
          <option value="history">History</option>
        </select>
        <select
          className="bg-blue-400 text-gray-50 rounded-[3px]"
          onChange={(e) => getTopStudent(e.target.value)}
        >
          <option value="math">Math</option>
          <option value="english">English</option>
          <option value="history">History</option>
        </select>
        <div className="flex items-center rounded-2xl">
          <input
            className="outline-none bg-gray-300 text-blue-500"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Enter name"
          />
          <button
            onClick={() => getStudentReport(input)}
            className="bg-blue-400 text-gray-50 cursor-pointer"
          >
            Search
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2">
        <ul className="flex flex-col gap-3 items-start">
          {students.map((s) => (
            <li
              key={s.id}
              className="flex items-center gap-5 text-gray-400 border-b border-gray-300"
            >
              <span className="text-[20px] font-bold text-blue-950">
                {s.name}
              </span>
              <p className="text-black">
                Math:{" "}
                <span
                  className={
                    s.grades.math >= 88 ? "text-green-500" : "text-gray-400"
                  }
                >
                  {s.grades.math}
                </span>
              </p>
              <p className="text-black">
                English:{" "}
                <span
                  className={
                    s.grades.english >= 88 ? "text-green-500" : "text-gray-400"
                  }
                >
                  {s.grades.english}
                </span>
              </p>
              <p className="text-black">
                History:{" "}
                <span
                  className={
                    s.grades.history >= 88 ? "text-green-500" : "text-gray-400"
                  }
                >
                  {s.grades.history}
                </span>
              </p>
            </li>
          ))}
        </ul>

        <div className="">
          <h2 className="text-red-400 text-[22px]">Result</h2>
          {resReport && <h2>{resReport}</h2>}

          <ul className="grid gap-2">
            {result.map((student) => (
              <li key={student.id}>
                {student.name} {student.subject}: {student.grades}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Students;
