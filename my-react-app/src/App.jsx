import React, {useEffect, useState} from "react";
import "./index.css";


const askSerwer = "https://swapi.info/api/people/1";

const firstPerson = () => {
  const [person, setPersonInfo] = useState("");

  useEffect(() => {
    async function getPersonInfo() {
      try {
        const responce = await fetch(askSerwer);
        const data = await responce.json();
        setPersonInfo(data);
      }
      catch (error){
        console.error('error here:', error);
      }
    }
    getPersonInfo();  
  }, [])
  return (
  <div className="star-wars-bg">
    <div className="star-wars-crawl text-center text-warning">
      {person ? (
        <>
        <h1>{person.name}</h1>
        <p>height: {person.height} cm</p>
        <p>mass: {person.mass} kg</p>
        <p>hair color: {person.hair_color}</p>
        <p>birth year: {person.birth_year}</p>
        <img src="https://24smi.org/public/media/resize/800x-/2018/1/19/03_YXwDG5x.jpg" alt="" />
        </>
        ) : (
          <h1>Loading...</h1>
        )}
      </div>
    </div>
  );
};

export default firstPerson;