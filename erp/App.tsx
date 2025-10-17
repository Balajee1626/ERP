import React, { useState, useEffect, useCallback } from "react";
import AuthScreen from "./screens/AuthScreen";
import ErpScreen from "./screens/ErpScreen";
import WhatsappFloatButton from "./components/ui/WhatsappFloatButton"; // ✅ use your separate file

/** Main App Component */
const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Check for existing session on mount
  useEffect(() => {
    try {
      const user = localStorage.getItem("erpUser");
      if (user) {
        setIsAuthenticated(true);
        const parsed = JSON.parse(user);
        setUserRole(parsed.role || (parsed.username === 'admin' ? 'admin' : 'user'));
      }
    } catch (error) {
      console.error("Could not access localStorage:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Handle login success
  const handleLogin = useCallback(() => {
    try {
      const user = localStorage.getItem("erpUser");
      if (user) {
        const parsed = JSON.parse(user);
        setUserRole(parsed.role || (parsed.username === 'admin' ? 'admin' : 'user'));
      }
    } catch {}
    setIsAuthenticated(true);
  }, []);

  // Handle logout
  const handleLogout = useCallback(() => {
    localStorage.removeItem("erpUser");
    setIsAuthenticated(false);
    setUserRole(null);
  }, []);

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 text-gray-800">
        <div className="text-xl font-medium">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text-main font-sans relative">
      {/* Conditional rendering */}
      {isAuthenticated ? (
        <ErpScreen onLogout={handleLogout} userRole={userRole} />
      ) : (
        <AuthScreen onLogin={handleLogin} />
      )}

      {/* WhatsApp floating button (imported from separate file) */}
      <WhatsappFloatButton />
    </div>
  );
};

export default App;
