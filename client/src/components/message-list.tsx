import { useEffect, useRef } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import { Bot, User } from "lucide-react";
import type { Message } from "@shared/schema";
import { format } from "date-fns";

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
  conversationId: string;
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const { user } = useAuth();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getUserInitials = () => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
    }
    if (user?.email) {
      return user.email[0].toUpperCase();
    }
    return "U";
  };

  if (isLoading) {
    return (
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4">
              <Skeleton className="w-8 h-8 rounded-full shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-20 w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6" data-testid="message-list">
      <div className="max-w-3xl mx-auto space-y-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-4 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
            data-testid={`message-${message.id}`}
          >
            <Avatar className={`w-8 h-8 shrink-0 ${message.role === 'user' ? 'bg-primary' : 'bg-muted'}`}>
              <AvatarFallback className={message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}>
                {message.role === 'user' ? (
                  <User className="w-4 h-4" />
                ) : (
                  <Bot className="w-4 h-4" />
                )}
              </AvatarFallback>
            </Avatar>

            <div className={`flex-1 space-y-1 ${message.role === 'user' ? 'flex flex-col items-end' : ''}`}>
              <div className={`text-xs text-muted-foreground ${message.role === 'user' ? 'text-right' : ''}`}>
                {message.role === 'user' ? getUserInitials() : 'Xyra AI'} • {format(new Date(message.createdAt), 'h:mm a')}
              </div>
              <div
                className={`rounded-lg px-4 py-3 ${
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground'
                }`}
                data-testid={`message-content-${message.id}`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                  {message.content}
                </p>
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
