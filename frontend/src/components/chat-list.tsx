"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export interface Chat {
  id: string;
  name: string;
  lastMessage?: string;
  timestamp?: string;
  unread?: number;
}

interface ChatListProps {
  chats: Chat[];
  selectedChatId?: string;
  onSelectChat: (chatId: string) => void;
}

export function ChatList({ chats, selectedChatId, onSelectChat }: ChatListProps) {
  return (
    <div className="w-80 border-r border-border bg-sidebar h-full overflow-y-auto flex flex-col">
      <div className="p-6 border-b border-sidebar-border bg-sidebar sticky top-0 z-10">
        <h2 className="text-2xl font-bold text-sidebar-foreground">Chats</h2>
      </div>
      <div className="flex flex-col flex-1">
        {chats.map((chat) => (
          <button
            key={chat.id}
            onClick={() => onSelectChat(chat.id)}
            className={cn(
              "w-full text-left p-4 hover:bg-sidebar-accent transition-colors border-b border-sidebar-border active:scale-[0.98]",
              selectedChatId === chat.id && "bg-sidebar-accent border-l-4 border-l-sidebar-primary"
            )}
          >
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12 ring-2 ring-sidebar-border">
                <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground font-semibold">
                  {chat.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-semibold text-sidebar-foreground truncate">
                    {chat.name}
                  </p>
                  {chat.timestamp && (
                    <span className="text-xs text-muted-foreground ml-2 shrink-0">
                      {chat.timestamp}
                    </span>
                  )}
                </div>
                {chat.lastMessage && (
                  <p className="text-sm text-muted-foreground truncate">
                    {chat.lastMessage}
                  </p>
                )}
                {chat.unread && chat.unread > 0 && (
                  <div className="mt-1 flex justify-end">
                    <span className="bg-sidebar-primary text-sidebar-primary-foreground text-xs font-semibold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                      {chat.unread}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

