import { TiDeleteOutline } from "react-icons/ti";
import { FaUser } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdOnlinePrediction } from "react-icons/md";
import { FaDollarSign } from "react-icons/fa";
import "../css/usercard.css";

function UserCard({ user, deleteUser, setSelected, chenchStatus }) {
  return (
    <li
      onClick={() => setSelected(user)}
      className={`user-card ${!user.isOnline ? "active" : ""}`}
    >
      <button onClick={() => deleteUser(user.id)} className="delete-user">
        <TiDeleteOutline />
      </button>

      <h2>{user.name}</h2>

      <span>
        <FaUser className="icon" />
        <b>Age:</b> {user.age} years
      </span>

      <span>
        <FaLocationDot className="icon" />
        <b>City:</b> {user.city}
      </span>

      <div className="element-online">
        <MdOnlinePrediction className="icon" />

        <div
          onClick={() => chenchStatus(user.id)}
          className="wrapper-btn-online"
        >
          <span
            className={`circle-online ${!user.isOnline ? "active" : ""}`}
          ></span>
        </div>

        <span className={`onlines ${!user.isOnline ? "active" : ""}`}>
          {user.isOnline ? "online" : "offline"}
        </span>
      </div>

      <span>
        <FaDollarSign className="icon salary-icon" />
        <b>Salary:</b> {user.salary}$
      </span>

      <div className="wrapper-skills">
        <b className="skills-title">Skills:</b>

        <ul className="list-skills">
          {Object.entries(user.skills).map(([key, skill]) => (
            <li key={key}>
              <b>{key}</b> - {skill.name} ({skill.experience} years)
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default UserCard;
