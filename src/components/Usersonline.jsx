import "../css/usersonline.css";
import { useState, useEffect } from "react";
import { FaUser } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";
import { IoSearchOutline } from "react-icons/io5";
import UserCard from "./UserCard";

const users = [
  {
    id: 1,
    name: "Alex",
    age: 25,
    city: "Prague",
    isOnline: true,
    salary: 3200,
    skills: {
      frontend: {
        name: "React",
        experience: 3,
      },
      backend: {
        name: "Node.js",
        experience: 2,
      },
      database: {
        name: "MongoDB",
        experience: 1,
      },
    },
  },

  {
    id: 2,
    name: "Maria",
    age: 29,
    city: "Berlin",
    isOnline: false,
    salary: 4100,
    skills: {
      frontend: {
        name: "Vue",
        experience: 4,
      },
      backend: {
        name: "Laravel",
        experience: 5,
      },
      database: {
        name: "MySQL",
        experience: 4,
      },
    },
  },

  {
    id: 3,
    name: "John",
    age: 31,
    city: "Warsaw",
    isOnline: true,
    salary: 5000,
    skills: {
      frontend: {
        name: "Angular",
        experience: 6,
      },
      backend: {
        name: "NestJS",
        experience: 4,
      },
      database: {
        name: "PostgreSQL",
        experience: 5,
      },
    },
  },

  {
    id: 4,
    name: "Daniel",
    age: 22,
    city: "London",
    isOnline: false,
    salary: 2800,
    skills: {
      frontend: {
        name: "HTML",
        experience: 2,
      },
      backend: {
        name: "Express",
        experience: 1,
      },
      database: {
        name: "SQLite",
        experience: 1,
      },
    },
  },

  {
    id: 5,
    name: "Sophia",
    age: 27,
    city: "Madrid",
    isOnline: true,
    salary: 4600,
    skills: {
      frontend: {
        name: "React",
        experience: 5,
      },
      backend: {
        name: "Firebase",
        experience: 3,
      },
      database: {
        name: "Firestore",
        experience: 3,
      },
    },
  },

  {
    id: 6,
    name: "Michael",
    age: 35,
    city: "New York",
    isOnline: false,
    salary: 6100,
    skills: {
      frontend: {
        name: "Next.js",
        experience: 5,
      },
      backend: {
        name: "Node.js",
        experience: 7,
      },
      database: {
        name: "Redis",
        experience: 4,
      },
    },
  },

  {
    id: 7,
    name: "Emma",
    age: 24,
    city: "Paris",
    isOnline: true,
    salary: 3500,
    skills: {
      frontend: {
        name: "Svelte",
        experience: 2,
      },
      backend: {
        name: "PHP",
        experience: 2,
      },
      database: {
        name: "MariaDB",
        experience: 2,
      },
    },
  },

  {
    id: 8,
    name: "David",
    age: 30,
    city: "Toronto",
    isOnline: true,
    salary: 5300,
    skills: {
      frontend: {
        name: "React Native",
        experience: 4,
      },
      backend: {
        name: "GraphQL",
        experience: 3,
      },
      database: {
        name: "PostgreSQL",
        experience: 4,
      },
    },
  },

  {
    id: 9,
    name: "Olivia",
    age: 26,
    city: "Rome",
    isOnline: false,
    salary: 3900,
    skills: {
      frontend: {
        name: "Angular",
        experience: 3,
      },
      backend: {
        name: "Spring Boot",
        experience: 2,
      },
      database: {
        name: "Oracle",
        experience: 2,
      },
    },
  },

  {
    id: 10,
    name: "Chris",
    age: 33,
    city: "Amsterdam",
    isOnline: true,
    salary: 7200,
    skills: {
      frontend: {
        name: "TypeScript",
        experience: 7,
      },
      backend: {
        name: "Go",
        experience: 5,
      },
      database: {
        name: "MongoDB",
        experience: 6,
      },
    },
  },

  {
    id: 11,
    name: "Isabella",
    age: 28,
    city: "Vienna",
    isOnline: true,
    salary: 4800,
    skills: {
      frontend: {
        name: "React",
        experience: 4,
      },
      backend: {
        name: "Django",
        experience: 4,
      },
      database: {
        name: "PostgreSQL",
        experience: 3,
      },
    },
  },

  {
    id: 12,
    name: "Ethan",
    age: 21,
    city: "Prague",
    isOnline: false,
    salary: 2500,
    skills: {
      frontend: {
        name: "CSS",
        experience: 1,
      },
      backend: {
        name: "Node.js",
        experience: 1,
      },
      database: {
        name: "MySQL",
        experience: 1,
      },
    },
  },

  {
    id: 13,
    name: "Mia",
    age: 32,
    city: "Lisbon",
    isOnline: true,
    salary: 6700,
    skills: {
      frontend: {
        name: "Vue",
        experience: 6,
      },
      backend: {
        name: "Nuxt.js",
        experience: 5,
      },
      database: {
        name: "Firebase",
        experience: 4,
      },
    },
  },

  {
    id: 14,
    name: "Lucas",
    age: 27,
    city: "Brussels",
    isOnline: false,
    salary: 4200,
    skills: {
      frontend: {
        name: "React",
        experience: 3,
      },
      backend: {
        name: "Express",
        experience: 3,
      },
      database: {
        name: "MongoDB",
        experience: 2,
      },
    },
  },

  {
    id: 15,
    name: "Charlotte",
    age: 34,
    city: "Stockholm",
    isOnline: true,
    salary: 8100,
    skills: {
      frontend: {
        name: "Next.js",
        experience: 8,
      },
      backend: {
        name: "NestJS",
        experience: 7,
      },
      database: {
        name: "PostgreSQL",
        experience: 7,
      },
    },
  },
  {
    id: 16,
    name: "Zidan",
    age: 24,
    city: "Berlin",
    isOnline: true,
    salary: 6300,
    skills: {
      frontend: {
        name: "React.js",
        experience: 3,
      },
      backend: {
        name: "Nest.js",
        experience: 5,
      },
      database: {
        name: "MySQL",
        experience: 2,
      },
    },
  },
];

// Что нужно сделать
// 1. Вывести список пользователей

// Использовать:

// users.map()
// 2. Для skills использовать
// Object.values(user.skills)
// Пример вывода
// Alex
// Возраст: 25
// Город: Prague
// Статус: Online
// Зарплата: 3200$

// Skills:
// - React (3 years)
// - Node.js (2 years)
// - MongoDB (1 year)
// Дополнительные задания (как на собеседовании)
// Easy
// Сделать зелёный текст если пользователь онлайн
// Красный если оффлайн
// Medium

// Вывести только пользователей:
// salary > 4000
// Hard

// Отсортировать пользователей:
// по возрасту
// по зарплате
// по имени

// Сделать:
// поиск пользователя
// фильтр online users
// сортировку через select
// отдельный компонент UserCard
// отдельный компонент SkillsList

function Usersonline() {
  const [searchUser, setSearchUser] = useState("");
  const [selected, setSelected] = useState(null);
  const [listUser, setListUser] = useState(() => {
    const getUsers = localStorage.getItem("users");
    return getUsers ? JSON.parse(getUsers) : users;
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(listUser));
  }, [listUser]);

  const isSortUser = (operation) => {
    // if (operation === "isonline") {
    //   setListUser((prev) => prev.filter((user) => !user.isOnline));
    // } else if (operation === "all") {
    //   setListUser(users);
    // } else if (operation === "age") {
    //   setListUser((prev) => [...prev].sort((a, b) => a.age - b.age));
    // } else if (operation === "salary") {
    //   setListUser((prev) => [...prev.sort((a, b) => a.salary - b.salary)]);
    // } else if (operation === "name") {
    //   setListUser((prev) =>
    //     [...prev].sort((a, b) => a.name.localeCompare(b.name))
    //   );
    // }

    switch (operation) {
      case "all":
        setListUser(users);
        break;

      case "isonline":
        setListUser((prev) => prev.filter((user) => user.isOnline));
        break;

      case "age":
        setListUser((prev) => [...prev].sort((a, b) => a.age - b.age));
        break;

      case "salary":
        setListUser((prev) => [...prev].sort((a, b) => a.salary - b.salary));
        break;

      case "name":
        setListUser((prev) =>
          [...prev].sort((a, b) => a.name.localeCompare(b.name))
        );
        break;
      case "a":
        setListUser((prev) =>
          [...prev].sort((a, b) => a.name.localeCompare(b.name))
        );
        break;
      case "z":
        setListUser((prev) =>
          [...prev].sort((a, b) => b.name.localeCompare(a.name))
        );

      default:
        return;
    }
  };

  const deleteUser = (id) => {
    setListUser((prev) => prev.filter((user) => user.id !== id));
  };

  const chenchStatus = (id) => {
    setListUser((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, isOnline: !user.isOnline } : user
      )
    );
  };

  const handleSearch = (names) => {
    if (!names || !names.trim()) return;

    setListUser(
      [...users].filter((u) =>
        u.name.toLowerCase().includes(names.toLowerCase())
      )
    );

    setSearchUser("");
  };

  return (
    <div className="wrapper-usersonline">
      <div className="text-usersonline">
        <FaUser className="iconUser" /> <b>Users</b>
      </div>
      <div className="wrapper-controls">
        <button onClick={() => isSortUser("all")} className="btn-control">
          Все
        </button>

        <button onClick={() => isSortUser("isonline")} className="btn-control">
          Онлайн
        </button>

        <div className="select-wrapper">
          <select
            onChange={(e) => isSortUser(e.target.value)}
            className="btn-control-select"
          >
            <option value="all">Cортировка</option>
            <option value="age">По возрасту</option>
            <option value="salary">По зарплате</option>
            <option value="name">По имени</option>
          </select>

          <MdKeyboardArrowDown className="select-arrow" />
        </div>

        <div className="select-wrapper">
          <select
            onChange={(e) => {
              isSortUser(e.target.value);
            }}
            className="btn-control-select"
          >
            <option value="">Сортировка (A-Z)</option>
            <option value="a">По имени (A-Z)</option>
            <option value="z">По имени (Z-A)</option>
          </select>

          <MdKeyboardArrowDown className="select-arrow" />
        </div>

        <div className="select-wrapper-search">
          <input
            value={searchUser}
            onChange={(e) => setSearchUser(e.target.value)}
            type="text"
            placeholder="User name..."
          />
          <button
            onClick={() => handleSearch(searchUser)}
            className="btn-search-user"
          >
            <IoSearchOutline className="icon-btn-search" />
          </button>
        </div>
      </div>

      <div className="wrapper-users">
        {listUser.length === 0 && (
          <p style={{ color: "gray", textAlign: "center", marginTop: "100px" }}>
            Users list is empty...
          </p>
        )}

        <ul className="list-users">
          {listUser.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              deleteUser={deleteUser}
              selected={selected?.id === user.id}
              setSelected={setSelected}
              chenchStatus={chenchStatus}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Usersonline;
