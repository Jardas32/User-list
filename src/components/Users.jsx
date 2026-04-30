import "../css/users.css";

const users = [
  { name: "Alice", age: 25, isActive: true },
  { name: "Bob", age: 30, isActive: false },
  { name: "Charlie", age: 20, isActive: true },
  { name: "David", age: 35, isActive: true },
  { name: "Eve", age: 28, isActive: false },
  { name: "Alex", age: 22, isActive: false },
];

users.map((u, i) => {
  u.id = i + 1;
});

// Пример выходных данных:
// ['Charlie', 'Alice', 'David']
// Указания:
// Используйте метод filter() для фильтрации активных пользователей.
// Используйте метод sort() для сортировки пользователей по возрасту.
// Используйте метод map() для извлечения имён пользователей.

const usersArr = users
  .filter((u) => u.isActive)
  .sort((a, b) => a.age - b.age)

function Users() {
  return (
    <div className="wrapper-user">
      <ul className="list-user">
        {usersArr.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default Users;
