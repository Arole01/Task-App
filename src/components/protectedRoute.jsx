import { Naviagte, Outlet } from "react-router";

function ProtectedRoute({ currentUser }) {
  if (!currentUser) {
    return <Naviagte to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
