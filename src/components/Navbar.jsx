import { useContext } from "react";
import { AuthContext } from "../context/Authcontext";

const Navbar = () => {
  const { state } = useContext(AuthContext);

  return (
    <div style={{ background: "#eee", padding: "10px" }}>
      {state.isLoggedIn ? (
        <h3>Welcome, {state.user.name}</h3>
      ) : (
        <h3>Please Login</h3>
      )}
    </div>
  );
};

export default Navbar;