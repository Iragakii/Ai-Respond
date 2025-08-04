import { Canvas } from "@react-three/fiber";
import React, { useRef } from "react";
import AgentCamera from "../Camera/AgentC";
import InputField from "./InputField";

const MainT = () => {
  const agentCameraRef = useRef<any>(null);

  const handleSendMessage = (message: string) => {
    // Simulate AI response (you can replace this with actual AI integration)
    const responses = [
      "Xin chào! Tôi đã nhận được tin nhắn của bạn.",
      "Cảm ơn bạn đã hỏi. Đây là câu trả lời của tôi.",
      "Tôi hiểu rồi. Hãy để tôi suy nghĩ về điều này.",
      "Đó là một câu hỏi hay! Tôi sẽ trả lời ngay.",
      "Tôi đang xử lý thông tin bạn vừa gửi.",
    ];

    const randomResponse =
      responses[Math.floor(Math.random() * responses.length)];

    // Make the robot speak the response
    if (agentCameraRef.current) {
      agentCameraRef.current.speak(randomResponse);
    }

    console.log("User message:", message);
    console.log("Robot response:", randomResponse);
  };

  return (
    <>
      <div style={{ position: "relative", width: "100%", height: "100vh" }}>
        <Canvas
          className="main-p-car"
          shadows
          camera={{ position: [0, 0, 8], fov: 50 }}
          style={{ width: "100%", height: "100%" }}
        >
          <AgentCamera ref={agentCameraRef} />
        </Canvas>

        <div
          style={{
            position: "absolute",
            bottom: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10,
            width: "100%",
            maxWidth: "700px",
            padding: "0 20px",
          }}
        >
          <InputField onSendMessage={handleSendMessage} />
        </div>
      </div>
    </>
  );
};

export default MainT;
