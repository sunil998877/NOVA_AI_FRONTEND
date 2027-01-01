import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Search, User, Settings, LogOut } from "lucide-react";
import { NotificationCenter } from "./NotificationCenter";
import { SidebarTrigger } from "./ui/sidebar";
import { Separator } from "./ui/separator";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./ui/breadcrumb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { getInitials } from "../lib/auth";
import { useAuth } from "../lib/AuthContext";
import AsePresenceControl from "./ase/AsePresenceControl";

const pageMeta = {
  "/": { title: "Dashboard", section: "Overview" },
  "/dashboard": { title: "Dashboard", section: "Overview" },
  "/dashboard-view": { title: "Dashboard View", section: "Overview" },
  "/leads": { title: "Lead Management", section: "Lead Management" },
  "/ase/dashboard": { title: "Sales Overview", section: "Sales Engine" },
  "/ase/leads": { title: "Lead Store", section: "Sales Engine" },
  "/ase/pipeline": { title: "Sales Pipeline", section: "Sales Engine" },
  "/ase/calls": { title: "Calling & Dialer", section: "Sales Engine" },
  "/ase/segments": { title: "Lead Segments", section: "Sales Engine" },
  "/ase/reports": { title: "ASE Reports", section: "Sales Engine" },
  "/ase/compliance": { title: "Compliance & DNC", section: "Sales Engine" },
  "/ase/playbook": { title: "Sales Playbook", section: "Sales Engine" },
  "/ase/settings": { title: "ASE Settings", section: "Sales Engine" },
  "/ase/settings/integrations": { title: "ASE Settings", section: "Sales Engine" },
  "/calls": { title: "Calling & Dialer", section: "Sales Engine" },
  "/ase/leads/import": { title: "Import Leads", section: "Lead Management" },
  "/campaigns": { title: "Your Campaigns", section: "Marketing" },
  "/campaign-analytics": { title: "Campaign Analytics", section: "Marketing" },
  "/message-crafter": { title: "Message Crafter", section: "Marketing" },
  "/message-crafting": { title: "Message Crafting", section: "Marketing" },
  "/email-management": { title: "Email Management", section: "Email" },
  "/email-tracking": { title: "Email Tracking", section: "Email" },
  "/newsletter-tracking": { title: "Newsletter Tracking", section: "Email" },
  "/find-influencers": { title: "Find Influencers", section: "Network" },
  "/my-influencers": { title: "My Influencers", section: "Network" },
  "/collaboration-history": { title: "Collaboration History", section: "Network" },
  "/chat": { title: "Chat", section: "Network" },
  "/find-leads": { title: "Find Leads", section: "Lead Management" },
};

const darkPageMeta = {
  "/dashboard/sellbird": { title: "Sellbird", section: "Dashboard" },
  "/email-accounts": { title: "Email Accounts", section: "Email" },
  "/meetings": { title: "Meetings", section: "Overview" },
  "/ase/callbacks": { title: "Callbacks Queue", section: "Sales Engine" },
  "/ase/cadence": { title: "Cadence Queue", section: "Sales Engine" },
  "/ase/replies": { title: "Reply Approvals", section: "Sales Engine" },
  "/ase/approvals": { title: "Action Approvals", section: "Sales Engine" },
  "/ase/team-console": { title: "Team Console", section: "Sales Engine" },
  "/ase/settings/integrations": { title: "Integrations", section: "ASE Settings" },
  "/ase/follow-ups": { title: "Cold Follow-Ups", section: "Sales Engine" },
  "/follow-ups": { title: "Cold Follow-Ups", section: "Sales Engine" },
  "/leads": { title: "Lead Operations", section: "Lead Management" },
};

function SiteHeader({ theme, onToggleTheme }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { pathname } = location;
  const darkMeta = darkPageMeta[pathname] || (!pageMeta[pathname] && pathname.startsWith("/ase/leads/")
    ? { title: "Lead Details", section: "Lead Store" }
    : null);
  const meta = (theme === "dark" && darkMeta) || pageMeta[pathname] || { title: "Dashboard", section: "Overview" };
  const today = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const displayName = user?.fullName || "NOVA user";
  const displayEmail = user?.email || "";
  const initials = getInitials(displayName, displayEmail);
  const themeLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 px-3 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:h-16 md:px-4">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-1 hidden h-4 sm:block" />
        <Breadcrumb className="hidden sm:block">
          <BreadcrumbList>
            <BreadcrumbItem>
              <span className="text-muted-foreground">{meta.section}</span>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="font-medium">{meta.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="truncate text-sm font-semibold sm:hidden">{meta.title}</h1>
        <Badge variant="outline" className="hidden border-primary/30 text-primary lg:inline-flex">
          {today}
        </Badge>
      </div>

      <div className="flex items-center gap-0 min-[480px]:gap-1.5 md:gap-2">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search campaigns, contacts..."
            className="h-9 w-44 bg-secondary/60 pl-8 lg:w-72"
          />
        </div>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Search">
          <Search />
        </Button>
        {location.pathname.startsWith("/ase") ? <AsePresenceControl /> : null}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={themeLabel}
          title={themeLabel}
          onClick={onToggleTheme}
          className="[&_svg]:size-[22px]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className={theme === "light" ? "rotate-180" : undefined}
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2v20M12 8l4.8-4.8M12 14l8-8M12 20l9.8-9.8M15.7 21.3l5.6-5.6" />
          </svg>
        </Button>
        <NotificationCenter />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-9 gap-2 px-2">
              <Avatar className="size-7">
                <AvatarFallback className="bg-primary text-[11px] text-primary-foreground">{initials}</AvatarFallback>
              </Avatar>
              <span className="hidden text-left text-sm leading-tight lg:block">
                <span className="block font-medium">{displayName}</span>
                <span className="block text-[11px] text-muted-foreground">Admin</span>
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
            <DropdownMenuItem>
              <User />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-destructive focus:text-destructive"
              onClick={async () => {
                await logout();
                navigate("/");
              }}
            >
              <LogOut />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export default SiteHeader;
