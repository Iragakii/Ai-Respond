import React, {
  useState,
  useRef,
  forwardRef,
  useImperativeHandle,
} from "react";
import {
  PresentationControls,
  Environment,
  OrbitControls,
} from "@react-three/drei";
import { Agent } from "../3d/RobotAgent";

interface AgentCameraProps {
  children?: React.ReactNode;
}

interface AgentCameraRef {
  speak: (text: string) => void;
  stopSpeaking: () => void;
}

export const AgentCamera = forwardRef<AgentCameraRef, AgentCameraProps>(
  ({ children }, ref) => {
    const [isRotating, setIsRotating] = useState(false);
    const agentRef = useRef<any>(null);

    useImperativeHandle(ref, () => ({
      speak: (text: string) => {
        if (agentRef.current) {
          agentRef.current.speak(text);
        }
      },
      stopSpeaking: () => {
        if (agentRef.current) {
          agentRef.current.stopSpeaking();
        }
      },
    }));

    return (
      <>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />

        <PresentationControls
          global
          snap={true}
          rotation={[0, 0, 0]}
          polar={[-Math.PI / 3, Math.PI / 3]}
          azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
        >
          <Agent ref={agentRef} />
          {children}
        </PresentationControls>

        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={1}
          maxDistance={15}
        />

        <Environment preset="studio" />
      </>
    );
  }
);

AgentCamera.displayName = "AgentCamera";

export default AgentCamera;
