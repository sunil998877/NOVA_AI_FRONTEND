import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import AppErrorBoundary from './components/AppErrorBoundary';
import { AuthProvider } from './lib/AuthContext';
import { OnboardingProvider } from './hooks/useOnboarding';
import { SocketProvider } from './context/SocketContext';
import { NotificationProvider } from './context/NotificationContext';
import { ToastProvider } from './components/ui/toast';
import './styles/global.css';
import './styles/dashboardDark.css';
import { collabApi } from './lib/api';

if (typeof window !== "undefined" && window.location.pathname.startsWith("/collab/")) {
  const parts = window.location.pathname.split("/collab/");
  const token = parts[1]?.split("/")[0]?.split("?")[0];
  if (token) {
    collabApi.prefetchPortal(token);
    import("./pages/CreatorCollabPortal");
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <OnboardingProvider>
          <SocketProvider>
            <NotificationProvider>
              <ToastProvider>
                <AppErrorBoundary>
                  <App />
                </AppErrorBoundary>
              </ToastProvider>
            </NotificationProvider>
          </SocketProvider>
        </OnboardingProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
