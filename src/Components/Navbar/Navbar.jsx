import { NavLink, useLocation } from "react-router-dom";

function Navbar({ user }) {
  const location = useLocation();

  // Check if current path is login or signup
  const isAuthPage =
    location.pathname === "/" || location.pathname === "/signup";

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "12px 0",
        backgroundColor: "#f8f8f8",
        borderBottom: "1px solid #ddd",
        gap: "20px",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* 🔹 Show Login/Signup when not logged in */}
      {!user && isAuthPage && (
        <>
          <NavLink
            to="/"
            style={({ isActive }) => ({
              color: isActive ? "#007bff" : "#333",
              textDecoration: "none",
              fontWeight: isActive ? "bold" : "normal",
            })}
          >
            Login
          </NavLink>
          <NavLink
            to="/signup"
            style={({ isActive }) => ({
              color: isActive ? "#007bff" : "#333",
              textDecoration: "none",
              fontWeight: isActive ? "bold" : "normal",
            })}
          >
            Sign Up
          </NavLink>
        </>
      )}

      {/* 🔹 Show product links only when logged in */}
      {user && !isAuthPage && (
        <>
          <NavLink
            to="/products"
            style={({ isActive }) => ({
              color: isActive ? "#007bff" : "#333",
              textDecoration: "none",
              fontWeight: isActive ? "bold" : "normal",
            })}
          >
            Products
          </NavLink>
          <NavLink
            to="/add-product"
            style={({ isActive }) => ({
              color: isActive ? "#007bff" : "#333",
              textDecoration: "none",
              fontWeight: isActive ? "bold" : "normal",
            })}
          >
            Add Product
          </NavLink>
        </>
      )}
    </nav>
  );
}

export default Navbar;
