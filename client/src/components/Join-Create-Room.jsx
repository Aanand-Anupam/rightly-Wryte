import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import api from "../utils/api";
import Room from "./Room";
import { useDispatch, useSelector } from "react-redux";
import { modifyRoom } from "../store/room-slice";
import { useNavigate } from "react-router";
import "./login_style.css"

export default function JoinRoom() {
    // const init_room = {
    //     userName: "",
    //     roomKey: ""
    // }
    const init_room = useSelector(state => state.room);

    const [room, setRoom] = useState(init_room);

    const dispatch = useDispatch();
    const navigate = useNavigate();


    //Target: we want to move this room state upwards.
    const handleJoin = async function (e) {
        try {
            e.preventDefault();
            const response = await api.post('/roomJoinForm', { ...room });
            console.log(response.data);
            if (response.data.success) {
                console.log("Trying to update the states");
                dispatch(modifyRoom(room)); // Here Problem lies
                console.log("Now navigating to room");
                navigate('/room');
            }

        } catch (error) {
            console.log(error);
            console.log(error?.response);
            window.alert(error?.response?.message);
        }
    }
    const handleCreateRoom = async function (e) {
        e.preventDefault();
        try {
            const response = await api.post('/createRoom', { ...room });

            console.log(response);

            if (response.data.success) {
                dispatch(modifyRoom(room));
                console.log("Room-> ", room);
            }

            console.log("Now navigating to room");
            navigate('/room');
        } catch (error) {
            comnsole.log(error);
            console.log(error?.response);
            window.alert(error?.response?.message);
        }
    }
    useEffect(() => {
    }, []);
    return (
        <>
            <div className="container"
                style={{
                    margin: "auto", fontSize: "2.5rem", marginBlockStart: "5rem",
                    width: "50%", boxShadow: "5px 5px 20px 5px #847577", overflow: "hidden",
                    borderRadius: "0.5rem", backgroundColor: "#ece2d0",

                }}>
                <div className="subContainer" style={{ fontFamily: "Dancing-Script, cursive" }}>
                    Join Room
                </div>
                <form >
                    <div className="subContainer">
                        <input type="text" name="roomName" placeholder="roomName" id="" value={room.userName} onChange={(e) => setRoom({ ...room, roomName: e.target.value })} />
                    </div>
                    <div className="subContainer">
                        <input type="text" name="roomKey" id="" placeholder="roomKey" value={room.roomKey} onChange={(e) => setRoom({ ...room, roomKey: e.target.value })} />
                    </div>

                    <div className="subContainer">
                        <button style={{ height: "100%" }} onClick={(e) => handleJoin(e)}>Join Room</button>

                    </div>
                    <div className="subContainer" style={{ marginBlockEnd: "4rem" }}>
                        <button style={{ height: "100%" }} onClick={(e) => handleCreateRoom(e)}>Create Room</button>

                    </div>

                </form>
            </div>
        </>
    )
}