import React from "react";
import "./Mini1.css";

function HobbiesList({ hobbies }) {
  return (
    <ul className="hobby-list">
      {hobbies.map((hobby, index) => (
        <li key={index} className="hobby-item">
          {hobby}
        </li>
      ))}
    </ul>
  );
}

export default HobbiesList;