"use client";

import { FolderOpen, Plus, Users, X, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface EmptyStateProps {
  icon: LucideIcon;
  message: string;
}

function EmptyState({ icon: Icon, message }: EmptyStateProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 text-copy-muted">
      <Icon className="size-8" />
      <p>{message}</p>
    </div>
  );
}

export function ProjectSidebar({ isOpen, onClose }: ProjectSidebarProps) {
  return (
    // Fixed, so it floats over the canvas instead of pushing it. `top-17` clears
    // the h-14 navbar plus the same 0.75rem gap used on the other edges.
    <aside
      aria-label="Projects"
      inert={!isOpen}
      className={cn(
        "fixed top-17 bottom-3 left-3 z-40 flex w-72 flex-col rounded-2xl border border-surface-border bg-surface/95 backdrop-blur-md transition-transform duration-200 ease-out",
        isOpen ? "translate-x-0" : "-translate-x-[calc(100%+0.75rem)]",
      )}
    >
      <div className="flex items-center justify-between border-b border-surface-border py-2 pr-2 pl-4">
        <h2 className="text-sm font-medium text-copy-primary">Projects</h2>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-xl text-copy-muted"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X className="size-5" />
        </Button>
      </div>

      <Tabs defaultValue="my-projects" className="min-h-0 flex-1 p-3">
        <TabsList className="w-full rounded-xl">
          <TabsTrigger value="my-projects">My Projects</TabsTrigger>
          <TabsTrigger value="shared">Shared</TabsTrigger>
        </TabsList>
        <TabsContent value="my-projects" className="overflow-y-auto">
          <EmptyState icon={FolderOpen} message="No projects yet" />
        </TabsContent>
        <TabsContent value="shared" className="overflow-y-auto">
          <EmptyState icon={Users} message="No shared projects" />
        </TabsContent>
      </Tabs>

      <div className="border-t border-surface-border p-3">
        <Button size="lg" className="w-full rounded-xl">
          <Plus />
          New Project
        </Button>
      </div>
    </aside>
  );
}
