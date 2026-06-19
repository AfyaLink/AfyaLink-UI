import { Navigate } from "react-router-dom";
import { getRole, ROLE_HOME } from "@/lib/role";

export default function RoleRouter() {
  const role = getRole();
  return <Navigate to={ROLE_HOME[role]} replace />;
}
