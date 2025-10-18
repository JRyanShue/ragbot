'use client'

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useSidebar } from "@/contexts/sidebar-context";

export function ChatInterface() {
  const { isOpen } = useSidebar();

  return (
    <div
      className="flex flex-col h-screen max-w-4xl p-4 transition-transform duration-200 border rounded-lg"
      style={{
        marginLeft: 'auto',
        marginRight: 'auto',
        transform: isOpen ? 'translateX(8rem)' : 'translateX(0)',
      }}
    >

      <ScrollArea className="flex-1 mb-4">
        <div className="space-y-4 pr-4">
          <div className="flex gap-3">
            <Avatar>
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
            <Card className="max-w-[80%]">
              <CardContent className="p-3">
                <p className="text-sm">Hello! How can I help you today?</p>
              </CardContent>
            </Card>
          </div>

          <div className="flex gap-3 justify-end">
            <Card className="max-w-[80%] bg-primary text-primary-foreground">
              <CardContent className="p-3">
                <p className="text-sm">I need help with my project.</p>
              </CardContent>
            </Card>
            <Avatar>
              <AvatarFallback>You</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </ScrollArea>

      <div className="border-t pt-4">
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Type your message..."
            className="flex-1"
          />
          <Button>Send</Button>
        </div>
      </div>
    </div>
  );
}
