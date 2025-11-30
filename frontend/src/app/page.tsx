"use client";

import { useState } from "react";
import { ChatList, type Chat } from "@/components/chat-list";
import { ChatView, type Message } from "@/components/chat-view";

// Mock data
const mockChats: Chat[] = [
  {
    id: "1",
    name: "Alice Johnson",
    lastMessage: "Hey, how are you doing?",
    timestamp: "2m ago",
    unread: 2,
  },
  {
    id: "2",
    name: "Bob Smith",
    lastMessage: "See you tomorrow!",
    timestamp: "1h ago",
  },
  {
    id: "3",
    name: "Charlie Brown",
    lastMessage: "Thanks for the help!",
    timestamp: "3h ago",
  },
  {
    id: "4",
    name: "Diana Prince",
    lastMessage: "Can we schedule a meeting?",
    timestamp: "Yesterday",
  },
  {
    id: "5",
    name: "Eve Wilson",
    lastMessage: "The project looks great!",
    timestamp: "2 days ago",
  },
];

const getInitialMessages = (chatId: string): Message[] => {
  const baseMessages: Record<string, Message[]> = {
    "1": [
      {
        id: "m1",
        text: "Hey! How are you doing?",
        sender: "other",
        timestamp: "10:30 AM",
      },
      {
        id: "m2",
        text: "I'm doing great, thanks for asking!",
        sender: "user",
        timestamp: "10:32 AM",
      },
      {
        id: "m3",
        text: "That's awesome! Want to grab coffee later?",
        sender: "other",
        timestamp: "10:33 AM",
      },
    ],
    "2": [
      {
        id: "m4",
        text: "See you tomorrow!",
        sender: "other",
        timestamp: "9:15 AM",
      },
    ],
    "3": [
      {
        id: "m5",
        text: "Thanks for the help with the project!",
        sender: "other",
        timestamp: "7:20 AM",
      },
      {
        id: "m6",
        text: "No problem, happy to help!",
        sender: "user",
        timestamp: "7:25 AM",
      },
    ],
  };
  return baseMessages[chatId] || [];
};

export default function Home() {
  const [selectedChatId, setSelectedChatId] = useState<string | undefined>(
    mockChats[0]?.id
  );
  const [messages, setMessages] = useState<Record<string, Message[]>>(() => {
    const initial: Record<string, Message[]> = {};
    mockChats.forEach((chat) => {
      initial[chat.id] = getInitialMessages(chat.id);
    });
    return initial;
  });

  const selectedChat = mockChats.find((chat) => chat.id === selectedChatId);
  const currentMessages = selectedChatId
    ? messages[selectedChatId] || []
    : [];

  const handleSendMessage = (text: string) => {
    if (!selectedChatId) return;

    const newMessage: Message = {
      id: `m${Date.now()}`,
      text,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => ({
      ...prev,
      [selectedChatId]: [...(prev[selectedChatId] || []), newMessage],
    }));
  };

  return (
    <div className="h-screen flex">
      <ChatList
        chats={mockChats}
        selectedChatId={selectedChatId}
        onSelectChat={setSelectedChatId}
      />
      {selectedChat ? (
        <div className="flex-1 flex flex-col">
          <ChatView
            chatName={selectedChat.name}
            messages={currentMessages}
            onSendMessage={handleSendMessage}
          />
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center bg-background">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-muted-foreground">
              Select a chat to start messaging
            </h3>
          </div>
        </div>
      )}
    </div>
  );
}
