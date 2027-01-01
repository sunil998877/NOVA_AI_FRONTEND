import React, { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, Outlet, Navigate, useLocation } from "react-router-dom";
import { SidebarInset, SidebarProvider } from "./components/ui/sidebar";
import AppSidebar from "./components/AppSidebar";
import SiteHeader from "./components/SiteHeader";
import { DashboardContent } from "./components/dashboardMotion";
import { useAuth } from "./lib/AuthContext";
import { canOpenAdmin } from "./lib/roles";
import { applyTheme, getTheme } from "./lib/theme";
import LoadingScreen from "./components/LoadingScreen";
import TopProgressBar from "./components/TopProgressBar";
import { collabApi } from "./lib/api";
import { RequireOnboardingComplete } from "./routes/ProtectedRoutes";

const Landing = lazy(() => import("./pages/Landing"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const DashboardView = lazy(() => import("./pages/DashboardView"));
const Campaigns = lazy(() => import("./pages/Campaigns"));
const CampaignAnalytics = lazy(() => import("./pages/CampaignAnalytics"));
const MessageCrafter = lazy(() => import("./pages/MessageCrafter"));
const MessageCrafting = lazy(() => import("./pages/MessageCrafting"));
const FindInfluencers = lazy(() => import("./pages/FindInfluencers"));
const MyInfluencers = lazy(() => import("./pages/MyInfluencers"));
const CollaborationHistory = lazy(() => import("./pages/CollaborationHistory"));
const Chat = lazy(() => import("./pages/Chat"));
const EmailManagement = lazy(() => import("./pages/EmailManagement"));
const EmailAccounts = lazy(() => import("./pages/EmailAccounts"));
const EmailTracking = lazy(() => import("./pages/EmailTracking"));
const NewsletterTracking = lazy(() => import("./pages/NewsletterTracking"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const UpdatePassword = lazy(() => import("./pages/UpdatePassword"));
const CreatorCollabPortal = lazy(() => import("./pages/CreatorCollabPortal"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Leads = lazy(() => import("./pages/Leads"));
const FindLeads = lazy(() => import("./pages/FindLeads"));
const AseDashboard = lazy(() => import("./pages/ase/AseDashboard"));
const AseLeads = lazy(() => import("./pages/ase/AseLeads"));
const AseLeadDetail = lazy(() => import("./pages/ase/AseLeadDetail"));
const AseLeadImport = lazy(() => import("./pages/ase/AseLeadImport"));
const AseCallbacks = lazy(() => import("./pages/ase/AseCallbacks"));
const AseCadenceQueue = lazy(() => import("./pages/ase/AseCadenceQueue"));
const AseReplyQueue = lazy(() => import("./pages/ase/AseReplyQueue"));
const AseApprovals = lazy(() => import("./pages/ase/AseApprovals"));
const MeetingsPage = lazy(() => import("./pages/meetings/MeetingsPage"));
const AseTeamConsole = lazy(() => import("./pages/ase/AseTeamConsole"));
const AsePipeline = lazy(() => import("./pages/ase/AsePipeline"));
const AseSegments = lazy(() => import("./pages/ase/AseSegments"));
const AseReports = lazy(() => import("./pages/ase/AseReports"));
const AseCompliance = lazy(() => import("./pages/ase/AseCompliance"));
const AseSettings = lazy(() => import("./pages/ase/AseSettings"));
const AsePlaybook = lazy(() => import("./pages/ase/AsePlaybook"));
const AseCalls = lazy(() => import("./pages/ase/AseCalls"));
const FollowUpDashboard = lazy(() => import("./pages/followups/FollowUpDashboard"));
const OnboardingPage = lazy(() => import("./pages/onboarding/OnboardingPage"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// The public site has its own theme. Only persist the dashboard preference here.
const DASHBOARD_THEME_KEY = "nova-dashboard-theme";

function useDashboardTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem(DASHBOARD_THEME_KEY) === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  function toggleDashboardTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      window.localStorage.setItem(DASHBOARD_THEME_KEY, next);
    } catch {
      // Switching still works when browser storage is disabled.
    }
  }

  return [theme, toggleDashboardTheme];
}

function AppShell({ theme, onToggleTheme }) {
  return (
    <SidebarProvider className="nova-workspace-colors nova-dashboard" data-dashboard-theme={theme}>
      <AppSidebar theme={theme} />
      <SidebarInset className="min-w-0 flex-1 overflow-x-hidden">
        <SiteHeader theme={theme} onToggleTheme={onToggleTheme} />
        <Suspense fallback={<span role="status" className="sr-only">Loading page...</span>}>
          <DashboardContent />
        </Suspense>
      </SidebarInset>
    </SidebarProvider>
  );
}

function RequireAuthBare() {
  return <RequireOnboardingComplete />;
}

function RequireAseAdmin() {
  const { user } = useAuth();
  if (!canOpenAdmin(user?.role)) {
    return <Navigate to="/ase/dashboard" replace />;
  }
  return <Outlet />;
}

function App() {
  const [theme, toggleDashboardTheme] = useDashboardTheme();
  const isCollab = typeof window !== "undefined" && window.location.pathname.startsWith("/collab/");
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    applyTheme(getTheme());

    if (isCollab) {
      const parts = window.location.pathname.split("/collab/");
      const token = parts[1]?.split("/")[0]?.split("?")[0];
      if (token) {
        collabApi.prefetchPortal(token);
      }
    }

    const timer = setTimeout(() => {
      setInitialLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, [isCollab]);

  if (initialLoading) {
    return (
      <LoadingScreen
        duration={3000}
        subtitle={isCollab ? "Opening collaboration portal..." : "Preparing your Nova workspace..."}
      />
    );
  }

  return (
    <Suspense fallback={null}>
      <TopProgressBar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/update-password" element={<UpdatePassword />} />
        <Route path="/collab/:token" element={<CreatorCollabPortal />} />
        <Route element={<RequireAuthBare />}>
          <Route path="/chat" element={<Chat />} />
          <Route path="/chat/:id" element={<Chat />} />
          <Route path="/sellbird" element={<OnboardingPage theme={theme} />} />
          <Route path="/onboarding" element={<Navigate to="/sellbird" replace />} />
        </Route>
        <Route element={
          <RequireOnboardingComplete>
            <AppShell theme={theme} onToggleTheme={toggleDashboardTheme} />
          </RequireOnboardingComplete>
        }>
          <Route path="/dashboard" element={<Dashboard mode="ase" theme={theme} />} />
          <Route path="/dashboard/sellbird" element={<Dashboard mode="sellbird" theme={theme} />} />
          <Route path="/dashboard-view" element={<DashboardView />} />
          <Route path="/campaigns" element={<Campaigns />} />
          <Route path="/campaign-analytics" element={<CampaignAnalytics />} />
          <Route path="/message-crafter" element={<MessageCrafter />} />
          <Route path="/message-crafting" element={<MessageCrafting />} />
          <Route path="/email-management" element={<EmailManagement />} />
          <Route path="/email-accounts" element={<EmailAccounts />} />
          <Route path="/email-tracking" element={<EmailTracking />} />
          <Route path="/newsletter-tracking" element={<NewsletterTracking />} />
          <Route path="/find-influencers" element={<FindInfluencers />} />
          <Route path="/my-influencers" element={<MyInfluencers />} />
          <Route path="/collaboration-history" element={<CollaborationHistory />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/find-leads" element={<FindLeads />} />
          <Route path="/ase/dashboard" element={<AseDashboard />} />
          <Route path="/ase/leads" element={<AseLeads />} />
          <Route path="/ase/leads/import" element={<AseLeadImport />} />
          <Route path="/ase/leads/:id" element={<AseLeadDetail />} />
          <Route path="/ase/callbacks" element={<AseCallbacks />} />
          <Route path="/ase/cadence" element={<AseCadenceQueue />} />
          <Route path="/ase/replies" element={<AseReplyQueue />} />
          <Route path="/ase/approvals" element={<AseApprovals />} />
          <Route path="/meetings" element={<MeetingsPage />} />
          <Route path="/ase/calls" element={<AseCalls />} />
          <Route path="/calls" element={<AseCalls />} />
          <Route path="/ase/team-console" element={<AseTeamConsole />} />
          <Route path="/ase/pipeline" element={<AsePipeline />} />
          <Route path="/ase/segments" element={<AseSegments />} />
          <Route path="/ase/reports" element={<AseReports />} />
          <Route element={<RequireAseAdmin />}>
            <Route path="/ase/compliance" element={<AseCompliance />} />
            <Route path="/ase/settings" element={<AseSettings />} />
            <Route path="/ase/settings/integrations" element={<AseSettings />} />
            <Route path="/ase/playbook" element={<AsePlaybook />} />
          </Route>
          <Route path="/follow-ups" element={<FollowUpDashboard />} />
          <Route path="/ase/follow-ups" element={<FollowUpDashboard />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default App;
