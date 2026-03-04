import { useState, useRef } from "react";
import "./App.css";
import defaultProfile from "./assets/profile.jpeg";

function App() {
  const [profileImage, setProfileImage] = useState(null);

  const fileInputRef = useRef(null);

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      const imageURL = URL.createObjectURL(file);
      setProfileImage(imageURL);
    }
  };

  return (
    <div className="app">
      <div className="profile-card">
        <div className="image-container" onClick={handleImageClick}>
          <img
            src={profileImage || defaultProfile}
            alt="Profile"
          />
          <div className="overlay">Edit</div>
        </div>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImageChange}
          accept="image/*"
          hidden
        />

        <h2>Yashaswini K</h2>
        <p>Email: yashaswini@example.com</p>
        <p>Role: Associate Software Engineer</p>
      </div>
    </div>
  );
}

export default App;
