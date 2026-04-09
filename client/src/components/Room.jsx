import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import api from "../utils/api";
import { useDispatch, useSelector } from "react-redux";
import "./login_style.css";
import { Link } from "react-router";
import "./room_style.css";

export default function Room() {
  const [loading, setLoading] = useState(true);
  const [roomName, setRoomName] = useState("");
  const [chats, setChats] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const parentRef = useRef(null);

  const initchatData = {
    creatorName: "",
    creatorId: "",
    message: "",
  };

  const [chatdata, setchatData] = useState(initchatData);

  const dispatch = useDispatch();
  const room = useSelector((state) => state.room);

  useEffect(() => {
    parentRef.current.scrollTop = parentRef.current.scrollHeight;
  }, [chats, setChats]);

  const socketRef = useRef(null);
  function initSocket() {
    console.log("initSocket calling...");
    setLoading(true);
    const socket = io(import.meta.env.VITE_BASE_URL, {
      withCredentials: true,
    });
    socketRef.current = socket;
    socket.on("connect", () => {
      console.log("Id: ", socket.id);
    });
    socket.emit("room-join", { ...room });

    socket.on("joined-room", (data) => {
      if (data.success) {
        setRoomName(data.roomName);
        console.log("success msg ", data.message);

        setchatData({
          ...chatdata,
          creatorName: data.user?.userName,
          creatorId: data.user?._id,
        });
        setChatHistory(data.chatHistory);
        setLoading(false);
        console.log("done!");
      } else {
        console.log("err", data.message);
      }
    });

    socket.on("user-joined-msg", (data) => {
      if (data.success) {
        console.log(data.message);
      } else {
        console.log("err", data.message);
      }
    });

    socketRef.current.on("chat-msg", (content) => {
      console.log(content);
      console.log("content: ", content);
      setChats((chats) => [...chats, content]);
    });

    socket.on("error", (err) => {
      console.log("Found a error: ", err);
    });
  }
  useEffect(() => {
    initSocket();
  }, []);

  const LoadingComponent = function () {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#ffffff",
        }}
      >
        <span style={{ color: "#847577", fontSize: "56px" }}>Loading....</span>
      </div>
    );
  };
  const ChatComponent = function () {
    console.log("Loading chat component");
    const handleSendForm = (e) => {
      e.preventDefault();
      socketRef.current.emit(
        "chat-msg",
        `${chatdata.creatorName}?${chatdata.creatorId}?${chatdata.message}`,
      );
      setchatData((prev) => ({ ...prev, message: "" }));
    };
    return (
      <>
        <div
          style={{
            position: "absolute",
            backgroundColor: "#ece2d0",
            top: "0rem",
            fontFamily: "cursive",
            fontSize: "1.25rem",
            paddingBlockStart: "0.5rem",
            textAlign: "center",
            zIndex: "1",
            display: "block",
            width: "100%",
            height: "2rem",
          }}
        >
          Chat Room
        </div>

        <div
          className="container"
          style={{
            height: "95vh",
            width: "100vw",
            marginBlockStart: "2.5rem",
            position: "relative",
            backgroundColor: "#6d2e46",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <div
            id="parent"
            ref={parentRef}
            style={{
              display: "flex",
              flexDirection: "column",
              overflowY: "scroll",
              alignItems: "center",
              height: "100%",
              width: "48%",
              backgroundColor: "#a26769",
            }}
          >
            {chatHistory.map((chat, id) => {
              return (
                <div
                  key={id}
                  style={{
                    width: "80%",
                    border: "none",
                    borderRadius: "1.5rem",
                    padding: "0.25rem 0.5rem",
                    marginBlockStart: "1rem",
                    height: "max-content",
                    backgroundColor: "#ffecd1",
                  }}
                >
                  <Link className="chatOwner"> {chat?.creator} </Link> :{" "}
                  {chat?.content?.replace("?", "")}{" "}
                </div>
              );
            })}
            {chats.map((chat, id) => {
              return (
                <div
                  key={id}
                  style={{
                    width: "80%",
                    border: "none",
                    borderRadius: "1.5rem",
                    padding: "0.25rem 0.5rem",
                    marginBlockStart: "1rem",
                    height: "max-content",
                    backgroundColor: "#ffecd1",
                    position: "relative",
                  }}
                >
                  <Link className="chatOwner">{chat.split("?")[0]}</Link> :{" "}
                  {chat.split("?")[2]}{" "}
                </div>
              );
            })}
          </div>

          <div
            className="formContainer"
            style={{
              position: "relative",
              marginTop: "auto",
              display: "flex",
              justifyContent: "center",
              backgroundColor: "#a26769",
              height: "100%",
              width: "48%",
            }}
          >
            <div
              style={{
                color: "#d4a373",
                fontFamily: "cursive",
                fontSize: "2.5rem",
                marginBlockStart: "3rem",
              }}
            >
              rightly-Wryte
              <div
                style={{
                  color: "#fff",
                  marginLeft: "3rem",
                  fontSize: "1.5rem",
                }}
              >
                Share you thoughts...
              </div>
            </div>
            <form
              onSubmit={handleSendForm}
              style={{
                position: "absolute",
                bottom: "2rem",
                height: "8rem",
                width: "80%",
                textAlign: "center",
              }}
            >
              <input
                type="text"
                name="user-chat"
                id=""
                value={chatdata.message}
                onChange={(e) =>
                  setchatData({ ...chatdata, message: e.target.value })
                }
                autoFocus="true"
              />
              <button
                type="submit"
                style={{ height: "2.5rem", borderRadius: "2rem" }}
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </>
    );
  };

  return (
    <>
      {loading && <LoadingComponent />}
      <ChatComponent />
    </>
  );
}
