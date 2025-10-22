import { Button } from "@/components/ui/button";
import { MessageSquare, Sparkles, Lightbulb, Code, Pencil } from "lucide-react";

interface EmptyStateProps {
  onNewChat: () => void;
}

export function EmptyState({ onNewChat }: EmptyStateProps) {
  const suggestions = [
    {
      icon: Lightbulb,
      title: "Explain a concept",
      description: "How does quantum computing work?",
    },
    {
      icon: Code,
      title: "Write code",
      description: "Create a React component for a todo list",
    },
    {
      icon: Pencil,
      title: "Creative writing",
      description: "Write a short story about space exploration",
    },
  ];

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-foreground">
            Welcome to Xyra AI
          </h2>
          <p className="text-lg text-muted-foreground">
            Start a new conversation or try one of these suggestions
          </p>
        </div>

        <Button 
          size="lg"
          onClick={onNewChat}
          className="mx-auto"
          data-testid="button-new-chat-empty"
        >
          <MessageSquare className="mr-2 w-5 h-5" />
          Start New Chat
        </Button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={onNewChat}
              className="p-4 rounded-lg border border-border bg-card hover-elevate active-elevate-2 text-left transition-all"
              data-testid={`suggestion-${index}`}
            >
              <suggestion.icon className="w-5 h-5 text-primary mb-2" />
              <h3 className="text-sm font-semibold text-card-foreground mb-1">
                {suggestion.title}
              </h3>
              <p className="text-xs text-muted-foreground">
                {suggestion.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
