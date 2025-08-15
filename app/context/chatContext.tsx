// chatContext.tsx
import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

interface ChatHistory {
  id: string;
  title: string;
  messages: ChatMessage[];
  preview?: string;
  date: Date;
}

interface ChatContextType {
  chatHistories: ChatHistory[];
  setChatHistories: React.Dispatch<React.SetStateAction<ChatHistory[]>>;
  loadChatHistories: () => Promise<void>;
  saveChatHistories: () => Promise<void>;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [chatHistories, setChatHistories] = useState<ChatHistory[]>([]);

  const loadChatHistories = async () => {
    try {
      const stored = await AsyncStorage.getItem("chat_histories");
      if (stored) {
        const parsed = JSON.parse(stored);
        // Convert dates back to Date objects
        const converted = parsed.map((item: ChatHistory) => ({
          ...item,
          date: new Date(item.date),
        }));
        setChatHistories(converted);
      }
    } catch (e) {
      console.error("❌ Failed to load chat history:", e);
    }
  };

  const saveChatHistories = async () => {
    try {
      await AsyncStorage.setItem("chat_histories", JSON.stringify(chatHistories));
    } catch (e) {
      console.error("❌ Failed to save chat history:", e);
    }
  };

  useEffect(() => {
    loadChatHistories();
  }, []);

  // ✅ Save to AsyncStorage whenever chatHistories changes
  useEffect(() => {
    if (chatHistories.length > 0) {
      saveChatHistories();
    }
  }, [chatHistories]);

  return (
    <ChatContext.Provider
      value={{ chatHistories, setChatHistories, loadChatHistories, saveChatHistories }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return context;
};
