import { useState } from "react"
import api from "../utils/api";
import { useNavigate } from "react-router";
import "./login_style.css"

export default function Register() {
    const initialState = { userName: "", email: "", password: "", role: 'user' };
    const [data, setData] = useState(initialState);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/register', { ...data });

            if (response.data.success) {
                console.log(response.data.message);
                navigate('/joinRoom');
            }
        } catch (error) {
            console.log(error.response.data.message);

            setData(initialState);
        }
    }
    return (
        <>
            <div className="container"
                style={{
                    margin: "auto", fontSize: "2.5rem", marginBlockStart: "5rem",
                    width: "50%", boxShadow: "5px 5px 20px 5px #847577", overflow: "hidden",
                    borderRadius: "0.5rem", backgroundColor: "#ece2d0",


                }}>
                <div className="subContainer">rightly-Wryte</div>
                <form onSubmit={handleSubmit}>
                    <div className="subContainer">
                        <input type="text" name="userName" id="userName" placeholder="userName" value={data.userName} onChange={(e) => (setData({ ...data, userName: e.target.value }))} />
                    </div>
                    <div className="subContainer">
                        <input type="email" placeholder="email" name="email" id="email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} />

                    </div>
                    <div className="subContainer">
                        <input type="password" name="password" id="" placeholder="password" value={data.password} onChange={(e) => (setData({ ...data, password: e.target.value }))} />

                    </div>
                    <div className="subContainer" style={{ marginBlockEnd: "4rem" }}>
                        <button type="submit" style={{ height: "100%" }}>Register</button>
                    </div>
                </form>
            </div>
            {/* 
            <div className="container"
                style={{
                    margin: "auto", fontSize: "2.5rem", marginBlockStart: "8rem",
                    width: "50%", boxShadow: "5px 5px 20px 5px #847577", overflow: "hidden",
                    borderRadius: "0.5rem", backgroundColor: "#ece2d0",


                }}>
                <div className="subContainer">rightly-Wryte</div>

                <form onSubmit={handleSubmit} >
                    <div className="subContainer">
                        <input type="text" style={{ backgroundColor: "#cebebe" }} name="userName" id="userName" placeholder="userName" value={data.userName} onChange={(e) => (setData({ ...data, userName: e.target.value }))} />

                    </div>
                    <div className="subContainer">
                        <input type="password" name="password" id="" placeholder="password" value={data.password} onChange={(e) => (setData({ ...data, password: e.target.value }))} />

                    </div>
                    <div className="subContainer" style={{ marginBlockEnd: "4rem" }}>
                        <button type="submit" style={{ height: "100%" }}>Login</button>
                    </div>
                </form>
            </div>
             */}
        </>
    )
}