import { useState } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router";
import "./login_style.css";

export default function Login() {
  const [data, setData] = useState({ userName: "", password: "" });

  const navigate = useNavigate();
  async function handleSubmit(e) {
    e.preventDefault();
    // console.log(import.meta.env.VITE_BASE_URL);
    const response = await api.post("/login", { ...data });

    if (response.data.success) {
      navigate("/joinRoom");
    }
    console.log(response);
  }
  return (
    <>
      <div
        className="container"
        style={{
          margin: "auto",
          fontSize: "2.5rem",
          marginBlockStart: "6rem",
          width: "50%",
          boxShadow: "5px 5px 20px 5px #847577",
          overflow: "hidden",
          borderRadius: "0.5rem",
          backgroundColor: "#ece2d0",
        }}
      >
        <div className="subContainer">rightly-Wryte</div>

        <form onSubmit={handleSubmit}>
          <div className="subContainer">
            <input
              type="text"
              name="userName"
              id="userName"
              placeholder="userName"
              value={data.userName}
              onChange={(e) => setData({ ...data, userName: e.target.value })}
            />
          </div>
          <div className="subContainer">
            <input
              type="password"
              name="password"
              id=""
              placeholder="password"
              value={data.password}
              onChange={(e) => setData({ ...data, password: e.target.value })}
            />
          </div>
          <div className="subContainer" style={{ marginBlockEnd: "4rem" }}>
            <button type="submit" style={{ height: "100%" }}>
              Login
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
