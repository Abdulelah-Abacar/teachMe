"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { GraduationCap, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLevel } from "@/contexts/level-context";

interface HeaderProps {
  onMenuClick?: () => void;
  showMenuButton?: boolean;
}

export function Header({ onMenuClick, showMenuButton = true }: HeaderProps) {
  const { level, score } = useLevel();

  return (
    <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="flex h-14 items-center justify-between px-3 sm:h-17 sm:px-6">
        <div className="flex items-center gap-2 sm:gap-3">
          {showMenuButton && (
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 lg:hidden"
              onClick={onMenuClick}
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 transition-opacity hover:opacity-80"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary sm:h-10 sm:w-10 sm:rounded-xl">
              <GraduationCap className="h-4 w-4 text-primary-foreground sm:h-6 sm:w-6" />
            </div>
            <span className="text-lg font-bold text-foreground sm:text-xl">
              علمني
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1.5 sm:gap-3 sm:px-4 sm:py-2">
            <span className="hidden text-sm text-muted-foreground sm:inline">
              المستوى:
            </span>
            <span className="text-sm font-semibold text-primary sm:text-base">
              {level}
            </span>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1.5 sm:gap-3 sm:px-4 sm:py-2">
            <span className="hidden text-sm text-muted-foreground sm:inline">
              النتيجة:
            </span>
            <span className="text-sm font-semibold text-foreground sm:text-base">
              {score.correct}/{score.total}
            </span>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
