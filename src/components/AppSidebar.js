import React, { useState, useEffect, useCallback, useRef } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  PanelsTopLeft,
  Mail,
  ChartBar,
  MessageSquare,
  Inbox,
  MousePointerClick,
  Newspaper,
  Users,
  Star,
  ChevronsUpDown,
  LogOut,
  Settings,
  User,
  History,
  Phone,
  PhoneCall,
  Flame,
  Layers,
  ShieldCheck,
  Upload,
  Database,
  ChevronUp,
  ChevronDown,
  CalendarClock,
  CalendarCheck,
  BookOpen,
  ClipboardCheck,
  Radar,
  Sparkles,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "./ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { getInitials } from "../lib/auth";
import { useAuth } from "../lib/AuthContext";
import { canOpenAdmin } from "../lib/roles";
import { aseOperatingApi, collabApi, replyDraftApi } from "../lib/api";
import { useToast } from "./ui/toast";
import { useSocket } from "../context/SocketContext";
import { cn } from "../lib/utils";

const navGroups = [
  {
    id: "overview",
    label: "DASHBOARD",
    icon: PanelsTopLeft,
    items: [
      { path: "/dashboard", label: "Sales Operations", icon: LayoutDashboard },
      { path: "/dashboard/sellbird", label: "Sellbird", icon: Radar },
    ],
  },
  {
    id: "lead_management",
    label: "LEAD MANAGEMENT",
    icon: Database,
    items: [
      { path: "/find-leads", label: "Find Leads", icon: Radar },
      { path: "/leads", label: "Lead Operations", icon: Users },
      { path: "/ase/leads/import", label: "Import Leads", icon: Upload },
    ],
  },
  {
    id: "sales_engine",
    label: "SALES ENGINE (ASE)",
    icon: Layers,
    items: [
      { path: "/ase/dashboard", label: "Sales Overview", icon: LayoutDashboard },
      { path: "/ase/leads", label: "Lead Store", icon: Users },
      { path: "/follow-ups", label: "Cold Follow-Ups", icon: CalendarClock },
      { path: "/ase/pipeline", label: "Sales Pipeline", icon: PanelsTopLeft },
      { path: "/ase/calls", label: "Calling & Dialer", icon: PhoneCall },
      { path: "/ase/cadence", label: "Cadence Queue", icon: History },
      { path: "/ase/approvals", label: "Action Approvals", icon: ClipboardCheck },
      { path: "/ase/replies", label: "Reply Approvals", icon: Inbox },
      { path: "/ase/callbacks", label: "Callbacks Queue", icon: Flame },
      { path: "/ase/team-console", label: "Team Console", icon: Phone },
      { path: "/ase/segments", label: "Segments", icon: Layers },
      { path: "/ase/reports", label: "ASE Reports", icon: ChartBar },
      { path: "/ase/compliance", label: "Compliance & DNC", icon: ShieldCheck, adminOnly: true },
      { path: "/ase/playbook", label: "Sales Playbook", icon: BookOpen, adminOnly: true },
      { path: "/ase/settings", label: "ASE Settings", icon: Settings, adminOnly: true },
    ],
  },
  {
    id: "sellbird",
    label: "SELLBIRD",
    icon: Sparkles,
    items: [
      { path: "/sellbird", label: "Sellbird", icon: Sparkles },
    ],
  },
  {
    id: "meetings",
    label: "MEETINGS",
    icon: CalendarCheck,
    items: [
      { path: "/meetings", label: "Meetings", icon: CalendarCheck },
    ],
  },
  {
    id: "marketing",
    label: "MARKETING",
    icon: Mail,
    items: [
      { path: "/campaigns", label: "Your Campaigns", icon: Mail },
      { path: "/campaign-analytics", label: "Campaign Analytics", icon: ChartBar },
      { path: "/message-crafting", label: "Message Crafting", icon: MessageSquare },
    ],
  },
  {
    id: "email",
    label: "EMAIL",
    icon: Inbox,
    items: [
      { path: "/email-accounts", label: "Email Accounts", icon: Inbox },
      { path: "/email-management", label: "Email Management", icon: Inbox },
      { path: "/email-tracking", label: "Email Tracking", icon: MousePointerClick },
      { path: "/newsletter-tracking", label: "Newsletter Tracking", icon: Newspaper },
    ],
  },
  {
    id: "network",
    label: "Influencer Marketing",
    icon: MessageSquare,
    items: [
      { path: "/find-influencers", label: "Find Influencers", icon: Users },
      { path: "/my-influencers", label: "My Influencers", icon: Star },
      { path: "/collaboration-history", label: "Collaboration History", icon: History },
      { path: "/chat", label: "Live Chat", icon: MessageSquare },
    ],
  },
];

function AppSidebar({ theme, ...props }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, authed } = useAuth();
  const { info: toastInfo, success: toastSuccess } = useToast();
  const chatPollQuietUntil = useRef(0);
  const approvalPollQuietUntil = useRef(0);
  const prevCountsRef = useRef({ approvals: null, replies: null });
  const isAdmin = canOpenAdmin(user?.role);
  const { socket } = useSocket();
  const { state, isMobile, setOpenMobile } = useSidebar();
  const isCollapsed = !isMobile && state === "collapsed";

  const displayName = user?.fullName || "NOVA user";
  const displayEmail = user?.email || "signed in";
  const initials = getInitials(displayName, displayEmail);

  const [chatStats, setChatStats] = useState({
    unreadCount: 0,
    totalMessages: 0,
    influencersCount: 0,
    count: 0,
  });
  const [pendingCounts, setPendingCounts] = useState({
    approvals: 0,
    replies: 0,
  });

  const isItemActive = useCallback(
    (path) => {
      if (theme === "dark") {
        const current = location.pathname;
        if (current === "/ase/leads/import") return path === current;
        if (current === "/ase/settings/integrations") return path === "/ase/settings";
        if (current === "/ase/follow-ups") return path === "/follow-ups";
        if (current === "/calls") return path === "/ase/calls";
        if (current === "/dashboard-view") return path === "/dashboard";
      }
      return (
        location.pathname === path ||
        (path === "/chat" && location.pathname.startsWith("/chat")) ||
        (path === "/dashboard" && (location.pathname === "/" || location.pathname === "/dashboard")) ||
        (path === "/message-crafting" && location.pathname === "/message-crafter") ||
        (path === "/ase/leads" && location.pathname.startsWith("/ase/leads/"))
      );
    },
    [location.pathname, theme]
  );

  const [openGroups, setOpenGroups] = useState(() => {
    try {
      const saved = localStorage.getItem("sidebar_open_groups");
      if (saved) return JSON.parse(saved);
    } catch (_) { }
    return {
      overview: true,
      lead_management: true,
      sellbird: true,
      meetings: true,
      ai_prospecting: true,
      sales_engine: true,
      marketing: true,
      email: true,
      network: true,
    };
  });

  const toggleGroup = (groupId) => {
    setOpenGroups((prev) => {
      const next = { ...prev, [groupId]: !prev[groupId] };
      try {
        localStorage.setItem("sidebar_open_groups", JSON.stringify(next));
      } catch (_) { }
      return next;
    });
  };

  useEffect(() => {
    const activeGroup = navGroups.find((g) =>
      g.items.some((item) => isItemActive(item.path))
    );
    if (activeGroup && !openGroups[activeGroup.id]) {
      setOpenGroups((prev) => ({ ...prev, [activeGroup.id]: true }));
    }
  }, [location.pathname, isItemActive]);

  const fetchChatCount = useCallback(async () => {
    if (!authed) return;
    if (Date.now() < chatPollQuietUntil.current) return;
    try {
      const res = await collabApi.getChatCount();
      chatPollQuietUntil.current = 0;
      if (res) {
        setChatStats({
          unreadCount: Number(res.unreadCount || 0),
          totalMessages: Number(res.totalMessages || 0),
          influencersCount: Number(res.influencersCount || 0),
          count: Number(res.count ?? (res.unreadCount > 0 ? res.unreadCount : res.totalMessages) ?? 0),
        });
      }
    } catch (err) {
      const down = !err?.status || err.status === 502 || err.status === 503;
      if (down) chatPollQuietUntil.current = Date.now() + 30000;
    }
  }, [authed]);

  useEffect(() => {
    if (!authed) return undefined;
    fetchChatCount();
    const interval = setInterval(fetchChatCount, 15000);
    const onChatEvent = () => fetchChatCount();
    window.addEventListener("nova-chat-updated", onChatEvent);
    return () => {
      clearInterval(interval);
      window.removeEventListener("nova-chat-updated", onChatEvent);
    };
  }, [fetchChatCount, authed, location.pathname]);

  const fetchPendingCounts = useCallback(async () => {
    if (!authed) return;
    if (Date.now() < approvalPollQuietUntil.current) return;
    try {
      const [approvalsRes, repliesRes] = await Promise.all([
        aseOperatingApi.listApprovals({ status: "PENDING", limit: 100 }).catch(() => null),
        replyDraftApi.list({ status: "PENDING_APPROVAL,NEEDS_HUMAN_REVIEW", limit: 100 }).catch(() => null),
      ]);
      approvalPollQuietUntil.current = 0;
      const approvalList = Array.isArray(approvalsRes?.data)
        ? approvalsRes.data
        : Array.isArray(approvalsRes?.approvals)
          ? approvalsRes.approvals
          : [];
      const replyCountsMap = repliesRes?.counts || repliesRes?.data?.counts || null;
      const replyTotal = replyCountsMap
        ? Number(replyCountsMap.PENDING_APPROVAL || 0) + Number(replyCountsMap.NEEDS_HUMAN_REVIEW || 0)
        : (Array.isArray(repliesRes?.data) ? repliesRes.data.length : (Array.isArray(repliesRes?.drafts) ? repliesRes.drafts.length : 0));

      const next = {
        approvals: approvalList.length,
        replies: replyTotal,
      };
      if (prevCountsRef.current.approvals !== null && next.approvals > prevCountsRef.current.approvals) {
        toastInfo("New Action Approval", `${next.approvals} item${next.approvals !== 1 ? "s" : ""} waiting in Action Approvals.`);
      }
      prevCountsRef.current = next;
      setPendingCounts(next);
    } catch (err) {
      const down = !err?.status || err.status === 502 || err.status === 503;
      if (down) approvalPollQuietUntil.current = Date.now() + 30000;
    }
  }, [authed, toastInfo]);

  useEffect(() => {
    if (!authed) return undefined;
    fetchPendingCounts();
    const interval = setInterval(fetchPendingCounts, 20000);
    return () => clearInterval(interval);
  }, [fetchPendingCounts, authed, location.pathname]);

  useEffect(() => {
    if (!socket) return;
    const onNewMsg = () => fetchChatCount();
    const onUpdated = () => fetchChatCount();
    const onReplyDraftCreated = (payload) => {
      fetchPendingCounts();
      const status = String(payload?.status || "").toUpperCase();
      if (status === "PENDING_APPROVAL" || status === "NEEDS_HUMAN_REVIEW") {
        toastInfo(
          "New Reply Approval",
          `Draft${payload?.intent ? ` (${String(payload.intent).replace(/_/g, " ")})` : ""} is waiting in Reply Approvals.`
        );
      }
    };
    const onReplyDraftUpdated = () => fetchPendingCounts();
    const onLeadReplyReceived = (payload) => {
      fetchPendingCounts();
      const from = payload?.name || payload?.email || "A lead";
      toastSuccess("New Email Reply Received", `${from} replied${payload?.subject ? `: ${payload.subject}` : ""}. Check Reply Approvals.`);
    };
    socket.on("newMessage", onNewMsg);
    socket.on("conversation:updated", onUpdated);
    socket.on("reply_draft:created", onReplyDraftCreated);
    socket.on("reply_draft:updated", onReplyDraftUpdated);
    socket.on("lead:reply_received", onLeadReplyReceived);
    return () => {
      socket.off("newMessage", onNewMsg);
      socket.off("conversation:updated", onUpdated);
      socket.off("reply_draft:created", onReplyDraftCreated);
      socket.off("reply_draft:updated", onReplyDraftUpdated);
      socket.off("lead:reply_received", onLeadReplyReceived);
    };
  }, [socket, fetchChatCount, fetchPendingCounts, toastInfo, toastSuccess]);

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip="NOVA Email Marketer" className="hover:bg-sidebar-accent">
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold tracking-wide">NOVA</span>
                <span className="truncate text-xs text-muted-foreground">Email Marketer</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="gap-1 px-1 py-2">
        {navGroups.map((group) => {
          const items = group.items.filter((item) => !item.adminOnly || isAdmin);
          if (!items.length) return null;
          const isOpen = openGroups[group.id] ?? true;
          const hasActiveItem = items.some((item) => isItemActive(item.path));

          if (isCollapsed) {
            return (
              <SidebarGroup key={group.id} className="p-1">
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      tooltip={`${group.label} (${items.length})`}
                      isActive={hasActiveItem}
                      onClick={() => toggleGroup(group.id)}
                    >
                      <group.icon className="size-4 text-sidebar-foreground dark:text-neutral-300" />
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            );
          }

          return (
            <div key={group.id} className="flex flex-col mb-1.5 select-none">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleGroup(group.id)}
                className="flex w-full items-center justify-between px-3 py-2 text-xs font-bold uppercase tracking-wider text-sidebar-foreground dark:text-neutral-200 hover:text-sidebar-accent-foreground dark:hover:text-white hover:bg-sidebar-accent dark:hover:bg-neutral-800/40 transition-colors rounded-md group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <group.icon className="size-4 shrink-0 text-sidebar-foreground dark:text-neutral-300 group-hover:text-sidebar-accent-foreground dark:group-hover:text-white transition-colors" />
                  <span className="truncate">{group.label}</span>
                </div>
                <span className="text-muted-foreground dark:text-neutral-400 group-hover:text-sidebar-foreground dark:group-hover:text-neutral-200 shrink-0 ml-1 transition-transform duration-200">
                  {isOpen ? (
                    <ChevronUp className="size-3.5 stroke-[2.25]" />
                  ) : (
                    <ChevronDown className="size-3.5 stroke-[2.25]" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="flex flex-col gap-0.5 mt-0.5 animate-in fade-in-50 duration-150">
                  {items.map((item) => {
                    const isActive = isItemActive(item.path);

                    return (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => {
                          if (isMobile) setOpenMobile(false);
                          navigate(item.path);
                        }}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex w-[calc(100%-1rem)] text-left items-center justify-between mx-2 pl-[0.8rem] pr-3 py-2 text-[13.5px] transition-all rounded-xl cursor-pointer",
                          isActive
                            ? "bg-sidebar-primary text-sidebar-primary-foreground font-semibold shadow-none"
                            : "text-sidebar-foreground/80 hover:text-sidebar-accent-foreground hover:bg-sidebar-accent font-normal"
                        )}
                      >
                        <div className="flex items-center min-w-0 gap-[0.7rem]">
                          <item.icon aria-hidden="true" className={cn("size-4 shrink-0", !isActive && "opacity-80")} />
                          <span className="truncate">{item.label}</span>
                        </div>
                        {item.path === "/ase/approvals" && pendingCounts.approvals > 0 && (
                          <span className="ml-auto text-[11px] px-1.5 py-0.2 rounded-full font-bold bg-amber-500 text-white">
                            {pendingCounts.approvals}
                          </span>
                        )}
                        {item.path === "/ase/replies" && pendingCounts.replies > 0 && (
                          <span className="ml-auto text-[11px] px-1.5 py-0.2 rounded-full font-bold bg-rose-500 text-white">
                            {pendingCounts.replies}
                          </span>
                        )}
                        {item.path === "/chat" && (chatStats.unreadCount > 0 || chatStats.totalMessages > 0) && (
                          <span
                            className={cn(
                              "ml-auto text-[11px] px-1.5 py-0.2 rounded-full font-bold",
                              chatStats.unreadCount > 0
                                ? "bg-emerald-500 text-white"
                                : "bg-muted text-muted-foreground"
                            )}
                          >
                            {chatStats.unreadCount > 0 ? chatStats.unreadCount : chatStats.totalMessages}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarFallback className="rounded-lg bg-primary text-primary-foreground">{initials}</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">{displayName}</span>
                    <span className="truncate text-xs text-muted-foreground">{displayEmail}</span>
                  </div>
                  <ChevronsUpDown className="ml-auto size-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                side="bottom"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <Avatar className="h-8 w-8 rounded-lg">
                      <AvatarFallback className="rounded-lg bg-primary text-primary-foreground">{initials}</AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-semibold">{displayName}</span>
                      <span className="truncate text-xs text-muted-foreground">{displayEmail}</span>
                    </div>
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
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

export default AppSidebar;
