import { useContext } from "react";
import { AuthContext } from "../context/Authcontext";

const Login = () => {
  const { dispatch } = useContext(AuthContext);

  const handleLogin = () => {
    dispatch({
      type: "LOGIN",
      payload: "Bhuvi",
    });
  };

  return (
    <div>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;