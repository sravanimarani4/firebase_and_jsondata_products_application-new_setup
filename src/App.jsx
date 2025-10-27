import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Registration from "./Components/Registration/Registration";
import Login from "./Components/Login/Login";
import ProductsList from "./Components/Products/ProductsList";
import AddProduct from "./Components/Products/AddProduct";
import Navbar from "./Components/Navbar/Navbar";
import { auth } from "./firebase";
import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";

// 🔒 Protected Route Component
function ProtectedRoute({ children }) {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  if (user === undefined) {
    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>Loading...</div>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  const [user, setUser] = useState(undefined);
  const location = useLocation();

  // ✅ Keep track of logged-in user (for Navbar)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  // 🔹 Hide Navbar on login/signup routes
  const hideNavbar =
    location.pathname === "/" || location.pathname === "/signup";

  if (user === undefined) {
    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>Loading...</div>
    );
  }

  return (
    <div className="app-container">
      {/* ✅ Show Navbar only when not on login/signup */}
      {!hideNavbar && <Navbar user={user} />}

      <Routes>
        {/* 🔓 Public routes */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Registration />} />

        {/* 🔒 Protected routes */}
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <ProductsList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-product"
          element={
            <ProtectedRoute>
              <AddProduct />
            </ProtectedRoute>
          }
        />

        {/* Redirect any unknown route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
