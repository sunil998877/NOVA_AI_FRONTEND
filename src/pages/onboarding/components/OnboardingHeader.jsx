import React from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, User } from "lucide-react";
import { NovaMark } from "../../../components/landing/NovaMark";
import { NotificationCenter } from "../../../components/NotificationCenter";
import { Avatar, AvatarFallback } from "../../../components/ui/avatar";
import { Button } from "../../../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import { useAuth } from "../../../lib/AuthContext";
import { getInitials } from "../../../lib/auth";

export default function OnboardingHeader() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const displayName = user?.fullName || "NOVA User";
  const displayEmail = user?.email || "";
  const initials = getInitials(displayName, displayEmail);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <NovaMark className="size-9 shadow-sm shadow-primary/20" />
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-foreground">NOVA AI</span>
            <span className="block text-[11px] text-muted-foreground">Prospecting Setup</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <NotificationCenter />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-9 gap-2 rounded-full px-2">
                <Avatar className="size-7">
                  <AvatarFallback className="bg-primary text-[11px] font-semibold text-primary-foreground">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden text-left text-xs leading-tight sm:block">
                  <span className="block font-medium text-foreground">{displayName}</span>
                  <span className="block text-[11px] text-muted-foreground">{displayEmail}</span>
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">{displayName}</p>
                  <p className="text-xs text-muted-foreground">{displayEmail}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem disabled>
                <User className="mr-2 size-4" />
                Onboarding in progress
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={async () => {
                  await logout();
                  navigate("/login");
                }}
              >
                <LogOut className="mr-2 size-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
