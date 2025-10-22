import { Button } from "@/components/ui/button";
import { MessageSquare, Sparkles, Zap } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold text-foreground">Xyra AI</span>
          </div>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            data-testid="button-login"
          >
            Sign In
          </Button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              Powered by Gemini 2.0 Flash
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Your Intelligent
              <br />
              <span className="text-primary">Conversational AI</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience natural conversations with advanced AI. Ask questions, get insights, and explore ideas with Xyra AI.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              onClick={() => window.location.href = '/api/login'}
              className="text-base"
              data-testid="button-get-started"
            >
              Get Started
              <MessageSquare className="ml-2 w-5 h-5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="p-6 rounded-lg bg-card border border-card-border space-y-3">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground">Natural Conversations</h3>
              <p className="text-sm text-muted-foreground">
                Chat naturally with AI that understands context and provides thoughtful responses.
              </p>
            </div>

            <div className="p-6 rounded-lg bg-card border border-card-border space-y-3">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground">Lightning Fast</h3>
              <p className="text-sm text-muted-foreground">
                Get instant responses powered by Google's latest Gemini 2.0 Flash model.
              </p>
            </div>

            <div className="p-6 rounded-lg bg-card border border-card-border space-y-3">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground">Persistent History</h3>
              <p className="text-sm text-muted-foreground">
                All your conversations are saved and accessible anytime, anywhere.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-border px-6 py-6">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 Xyra Official. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
