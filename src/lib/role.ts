export type UserRole =
  | "patient"
  | "community"
  | "health_worker"
  | "ambulance"
  | "counselor";

const KEY = "afyalink_role";

export function setRole(role: UserRole) {
  try { localStorage.setItem(KEY, role); } catch {}
}

export function getRole(): UserRole {
  try {
    const v = localStorage.getItem(KEY) as UserRole | null;
    return v ?? "patient";
  } catch {
    return "patient";
  }
}

export const ROLE_LABELS: Record<UserRole, string> = {
  patient: "Patient",
  community: "Community Member",
  health_worker: "Health Worker",
  ambulance: "Ambulance Team",
  counselor: "Counselor",
};

export const ROLE_HOME: Record<UserRole, string> = {
  patient: "/home",
  community: "/community-dashboard",
  health_worker: "/provider-dashboard",
  ambulance: "/ambulance-dashboard",
  counselor: "/counselor-dashboard",
};
