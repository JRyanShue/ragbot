'use client'

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Plus, MessageSquare, PanelLeft } from "lucide-react";
import Link from "next/link";
import { useSidebar } from "@/contexts/sidebar-context";

export function Sidebar() {
  const { isOpen, toggleSidebar } = useSidebar();

  return (
    <div className="absolute left-0 top-0 h-full z-20">
      <div className={`flex flex-col h-full w-64 border-r bg-muted/10 transition-transform duration-200 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-4">
            <Button className="w-full" size="sm">
              <Plus className="mr-2 h-4 w-4" />
              New Chat
            </Button>
          </div>

          <Separator />

          <ScrollArea className="flex-1 px-2">
            <div className="space-y-1 py-2">
              <Link href="/chat/1">
                <Button variant="ghost" className="w-full justify-start" size="sm">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Previous Chat 1
                </Button>
              </Link>
              <Link href="/chat/2">
                <Button variant="ghost" className="w-full justify-start" size="sm">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Previous Chat 2
                </Button>
              </Link>
            </div>
          </ScrollArea>

          <Separator />

          <div className="p-4">
            <div className="text-xs text-muted-foreground">
              Chat History
            </div>
          </div>
        </div>
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={toggleSidebar}
        className="absolute top-4 z-10 !transition-[left] !duration-200 border"
        style={{ left: isOpen ? 'calc(16rem + 1rem)' : '1rem' }}
      >
        <PanelLeft className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        className="absolute top-4 z-10 !transition-[left] !duration-200 border"
        style={{ left: isOpen ? 'calc(16rem + 3.5rem)' : '3.5rem' }}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}
