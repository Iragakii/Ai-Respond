import React, {
  useState,
  FC,
  ChangeEvent,
  FormEvent,
  useRef,
  useEffect,
} from "react";
import { useNavigate } from "react-router-dom";

interface InputFieldProps {
  onSendMessage?: (message: string) => void;
}

const InputField: FC<InputFieldProps> = ({ onSendMessage }) => {
  const [input, setInput] = useState<string>("");
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [inputMode, setInputMode] = useState<"text" | "voice">("text");
  const navigate = useNavigate();
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize speech recognition if available
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = "vi-VN"; // Vietnamese language

      recognitionRef.current.onstart = () => {
        setIsListening(true);
      };

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
        setIsRecording(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
        setIsRecording(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        setIsRecording(false);
      };
    }
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedInput = input.trim();
    if (trimmedInput !== "") {
      if (onSendMessage) {
        onSendMessage(trimmedInput);
      } else {
        navigate(
          `/chat?agent=marketing-assistant&message=${encodeURIComponent(
            trimmedInput
          )}`
        );
      }
      setInput("");
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert("Trình duyệt không hỗ trợ ghi âm");
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
      setIsListening(false);
    } else {
      setIsRecording(true);
      recognitionRef.current.start();
    }
  };

  const toggleInputMode = () => {
    setInputMode(inputMode === "text" ? "voice" : "text");
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      setIsListening(false);
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto p-4 bg-white">
      {/* Dashed line above */}
      <div className="text-center mb-4">
        <span className="text-black font-mono text-sm">------</span>
      </div>

      {/* Input mode toggle */}
      <div className="flex justify-center mb-3">
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            type="button"
            onClick={toggleInputMode}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
              inputMode === "text"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Nhập văn bản
          </button>
          <button
            type="button"
            onClick={toggleInputMode}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
              inputMode === "voice"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Ghi âm
          </button>
        </div>
      </div>

      {/* Input field */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={handleChange}
            placeholder={
              inputMode === "text"
                ? "Hỏi bất cứ điều gì"
                : "Nhấn mic để ghi âm hoặc nhập văn bản"
            }
            className="w-full px-3 py-2 pr-10 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            disabled={isListening}
          />

          {/* Microphone button inside input */}
          {inputMode === "voice" && (
            <button
              type="button"
              onClick={toggleRecording}
              className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-1 rounded-full transition-colors ${
                isRecording
                  ? "text-red-500 bg-red-50 hover:bg-red-100"
                  : isListening
                  ? "text-blue-500 bg-blue-50 animate-pulse"
                  : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
              }`}
              disabled={isListening}
            >
              <i
                className={`ri-mic-line text-lg ${
                  isRecording ? "animate-pulse" : ""
                }`}
              ></i>
            </button>
          )}
        </div>

        {/* Recording status */}
        {isListening && (
          <div className="mt-2 text-center">
            <span className="text-sm text-blue-600 animate-pulse">
              🎤 Đang nghe...
            </span>
          </div>
        )}
      </form>

      {/* Three buttons below */}
      <div className="flex justify-center gap-2">
        <button
          type="button"
          className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-50 transition-colors flex items-center justify-center"
        >
          <i className="ri-image-line text-gray-500"></i>
        </button>
        <button
          type="button"
          className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-50 transition-colors flex items-center justify-center"
        >
          <i className="ri-attachment-line text-gray-500"></i>
        </button>
        <button
          type="button"
          onClick={inputMode === "voice" ? toggleRecording : undefined}
          className={`w-8 h-8 border rounded transition-colors flex items-center justify-center ${
            inputMode === "voice"
              ? isRecording
                ? "border-red-300 bg-red-50 hover:bg-red-100"
                : "border-blue-300 bg-blue-50 hover:bg-blue-100"
              : "border-gray-300 hover:bg-gray-50"
          }`}
        >
          <i
            className={`ri-mic-line ${
              inputMode === "voice"
                ? isRecording
                  ? "text-red-500 animate-pulse"
                  : "text-blue-500"
                : "text-gray-500"
            }`}
          ></i>
        </button>
      </div>

      {/* Voice recording help text */}
      {inputMode === "voice" && (
        <div className="mt-3 text-center">
          <p className="text-xs text-gray-500">
            Nhấn vào biểu tượng mic để bắt đầu ghi âm
          </p>
        </div>
      )}
    </div>
  );
};

export default InputField;
