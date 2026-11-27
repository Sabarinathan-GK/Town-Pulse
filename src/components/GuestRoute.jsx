import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const GuestRoute = () => {
  const { isUserLoggedIn } = useSelector(
    (state) => state.auth
  );

  if (isUserLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default GuestRoute;
