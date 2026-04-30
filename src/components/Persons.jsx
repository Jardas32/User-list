import { useStore } from "../store/store";
import "../css/persons.css";

function Persons() {
  const {
    activePerson,
    filterActivePerson,
    filterResetPerson,
    deletePerson,
    sortPerson,
    clearList,
  } = useStore();

  return (
    <div className="container">
      <div className="wrapper-filter">
        <button onClick={() => filterResetPerson()} className="btn-filter">
          Все
        </button>
        <button onClick={() => filterActivePerson()} className="btn-filter">
          Активные
        </button>
       
        <select
          onChange={(e) => sortPerson(e.target.value)}
          className="custom-select"
        >
          <option value="">Сортировка</option>
          <option value="min">По убыванию</option>
          <option value="max">По наростанию</option>
        </select>

        <button onClick={() => clearList()} className="btn-filter">
          Очистить список
        </button>
        <span style={{ color: "gray", fontSize: "16px" }}>
          Пользователей: {activePerson.length}
        </span>
      </div>
      <div className="wrapper-persons">
        {activePerson.length === 0 && (
          <p style={{ textAlign: "center", marginTop: "50px" }}>
            Person is not found...
          </p>
        )}
        <ul className="list-person">
          {activePerson.map((p) => (
            <li key={p.id} className="person">
              <span className="name">{p.name}</span>
              {p.isActive ? (
                <span className="person-active">online</span>
              ) : (
                <span className="person-active active">offline</span>
              )}
              <span className="email">{p.email}</span>
              <span className={`age ${p.age > 30 ? "active" : ""}`}>
                {p.age} лет
              </span>
              <button
                onClick={() => deletePerson(p.id)}
                className="btn-delete-user"
              >
                X
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Persons;
