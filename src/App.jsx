import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";

import { auth } from "./firebase";

import Layout from "./components/Layout";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import WorkoutsPage from "./pages/WorkoutsPage";
import ProfilePage from "./pages/ProfilePage";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // #region agent log
    fetch('http://127.0.0.1:7819/ingest/033cae60-e515-4319-8335-31f24c3677e8',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'6922db'},body:JSON.stringify({sessionId:'6922db',location:'App.jsx:auth-subscribe',message:'subscribing to auth',data:{hasAuth:Boolean(auth)},hypothesisId:'C',timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      // #region agent log
      fetch('http://127.0.0.1:7819/ingest/033cae60-e515-4319-8335-31f24c3677e8',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'6922db'},body:JSON.stringify({sessionId:'6922db',location:'App.jsx:auth-state',message:'auth state changed',data:{hasUser:Boolean(currentUser),path:window.location.pathname},hypothesisId:'C',timestamp:Date.now()})}).catch(()=>{});
      // #endregion
      setUser(currentUser);
      setLoading(false);
    }, (error) => {
      // #region agent log
      fetch('http://127.0.0.1:7819/ingest/033cae60-e515-4319-8335-31f24c3677e8',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'6922db'},body:JSON.stringify({sessionId:'6922db',location:'App.jsx:auth-error',message:'auth listener error',data:{message:error?.message},hypothesisId:'C',timestamp:Date.now()})}).catch(()=>{});
      // #endregion
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <BrowserRouter>
      {user ? (
        <Layout user={user} onLogout={handleLogout}>
          <Routes>
            <Route path="/" element={<DashboardPage user={user} />} />
            <Route path="/workouts" element={<WorkoutsPage user={user} />} />
            <Route path="/profile" element={<ProfilePage user={user} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      ) : (
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App;
