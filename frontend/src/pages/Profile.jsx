import { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/user/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(res.data.user);
    } catch (err) {
      console.log(err);
    }
  };

  if (!user) return <h2 style={{ color: "white", textAlign: "center" }}>Loading...</h2>;

  return (
    <div className="profile-container">
      <div className="profile-card">

        <h1>👤 Profile</h1>

        <h2>Name: {user.name}</h2>
        <h3>Email: {user.email}</h3>

        <p>
          Interests:
        </p>

        {user.interests?.length > 0 ? (
          user.interests.map((item, index) => (
            <span key={index} className="profile-tag">
              {item}
            </span>
          ))
        ) : (
          <p>No interests yet</p>
        )}

      </div>
    </div>
  );
}

export default Profile;