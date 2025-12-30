import React from "react";
import HobbiesList from "./Mini4.jsx";

function List() {
  const hobbies = ["Reading", "Traveling", "Cooking", "Photography", "Music"];

  return (
    <div>
      <h2>My Hobbies</h2>
      <HobbiesList hobbies={hobbies} />
    </div>
  );
}

export default List;