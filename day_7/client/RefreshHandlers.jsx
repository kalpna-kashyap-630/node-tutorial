import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function RefreshHandlers({ setIsAuthenticated }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      setIsAuthenticated(true);

      if (
        location.pathname === "/" ||
        location.pathname === "/login" ||
        location.pathname === "/signup"
      ) {
        navigate("/user", { replace: true });
      }
    } else {
      setIsAuthenticated(false);

      if (
        location.pathname === "/user" ||
        location.pathname === "/add" ||
        location.pathname.startsWith("/update")
      ) {
        navigate("/login", { replace: true });
      }
    }
  }, [location, navigate, setIsAuthenticated]);

  return null;
}

export default RefreshHandlers;