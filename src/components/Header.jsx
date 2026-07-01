import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";



export default function Header() {
  const {
    isLoggedIn,
    login,
    logout,
  } = useContext(AuthContext);
  return (
    <nav>
    <h2>{isLoggedIn ? "Logged In" : "Logged Out"}</h2>

    <button onClick={login}>
      Login
    </button>

    <button onClick={logout}>
      Logout
    </button>
  </nav>
  )
}
