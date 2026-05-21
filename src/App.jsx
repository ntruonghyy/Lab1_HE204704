import { useState } from "react";
import "./App.css";
import avatar from "./assets/hero.png";

 

function Header() {
  const [isOnline, setIsOnline] = useState(true);
  const name = "Nguyen Truong Huy";
  const nameID = "HE204704";
  const ClassName = "NS-2004";
  const major = "Software Engineering";
  const hobbies = ["Reading", "Gaming", "Coding"];
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [likes, setLikes] = useState(0);
  return (
    <>
         <p><h1>My Profile</h1></p>
       
      <center><img src={avatar} alt="Avatar" width="300" /></center>
      <p> {name}</p>
      <p> {nameID}</p>
      <p> {ClassName}</p>
      <p> {major}</p>
      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
      
      <div className="card-status">
         
          <p className="likes-count">Likes: {likes}</p>
        </div>
         <div className="theme-toggle">
          <button onClick={() => setIsDarkMode(!isDarkMode)}>
            {isDarkMode ? " Light Mode" : " Dark Mode"}
          </button>
        </div>
        <button 
          onClick={() => setIsOnline(!isOnline)}
          className={isOnline ? "btn-online" : "btn-offline"}
        >
          {isOnline ? 'Online' : ' Offline'}
        </button>
      <button onClick={() => setLikes(likes + 1)}>
        Like
      </button>
     
    </>
  );
}

function App() {
  return (
    <>
      <Header />
    </>
  );
}

export default App;