"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import { isAxiosError } from "axios";
import { apiClient } from "@/api/client";
import { tokenStorage } from "@/utils/tokenStorage";
import { normalizeOrganisationId } from "@/utils/organisationId";
import {
  User,
  AuthState,
  JwtPayload,
  LoginRequest,
  LoginApiResponse,
  OrgType,
  mapBackendRoleToFrontend,
} from "@/types/auth";
import { OrganisationApiResponse } from "@/types/tenants";
import { tryDevLogin } from "@/utils/devAuth";

const IS_DEV = process.env.NEXT_PUBLIC_DEV_AUTH === "true";

// ── Context shape ──────────────────────────────────────────────────

interface AuthContextValue extends AuthState {
  login: (credentials: LoginRequest) => Promise<{ redirectTo: string }>;
  logout: () => void;
  completeOnboarding: (org: {
    organisationId: string;
    organisationName: string;
    orgType: OrgType;
  }) => void;
  completePasswordReset: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  status: "loading",
  user: null,
  login: async () => ({ redirectTo: "/log-in" }),
  logout: () => {},
  completeOnboarding: () => {},
  completePasswordReset: () => {},
});

// ── Helper ─────────────────────────────────────────────────────────

function buildUserFromJwt(payload: JwtPayload & { orgType?: OrgType; donorScope?: string | null; fullName?: string }): User {
  const role = mapBackendRoleToFrontend(payload.role);

  // Try to restore organisation data from localStorage cache
  const cachedUserData = tokenStorage.getUserData();

  return {
    id: Number(payload.sub),
    email: payload.email,
    fullName: payload.fullName ?? payload.email,
    role,
    backendRole: payload.role,
    organisationId: normalizeOrganisationId(payload.organisationId) || cachedUserData?.organisationId,
    organisationName: cachedUserData?.organisationName,
    orgType: (payload.orgType || cachedUserData?.orgType) as OrgType | undefined,
    donorScope: payload.donorScope ?? null,
    mustChangePassword: false,
  };
}

// ── Provider ───────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [state, setState] = useState<AuthState>({
    // Start as 'loading' to prevent flash of unauthenticated content
    status: "loading",
    user: null,
  });

  /**
   * initializeAuth — runs once on mount.
   * Backend has no refresh token endpoint, so we check if a stored
   * access token exists in localStorage. If valid (not expired), user
   * is automatically re-authenticated. This persists across browser
   * restarts until the token expires or user explicitly logs out.
   */
  const initializeAuth = useCallback(async () => {
    console.log("DEBUG: initializeAuth called");
    if (tokenStorage.hasSession()) {
      try {
        const token = tokenStorage.getAccessToken()!;
        const payload = jwtDecode<JwtPayload>(token);
        console.log("DEBUG: Token decoded, org from JWT:", payload.organisationId);
        // Check token hasn't expired
        if (payload.exp * 1000 > Date.now()) {
          let user = buildUserFromJwt(payload);
          console.log("DEBUG: User built from JWT:", user);

          // Try to fetch fresh organisation data from API
          try {
            console.log("DEBUG: Fetching organisations from API...");
            // skipAuthRedirect: this runs on every page, including the public landing page. A token the
            // backend rejects (e.g. signed with an old secret) must not bounce a visitor to /log-in.
            const { data: orgs } = await apiClient.get<OrganisationApiResponse[]>("/organisations", {
              skipAuthRedirect: true,
            });
            console.log("DEBUG: Organisations fetched:", orgs);
            const safeOrgId = normalizeOrganisationId(user.organisationId);
            const safeOrgs = orgs.filter((org) => normalizeOrganisationId(org.id));
            const selectedOrg = safeOrgId
              ? (safeOrgs.find((org) => normalizeOrganisationId(org.id) === safeOrgId) ?? safeOrgs[0])
              : safeOrgs[0];
            if (selectedOrg) {
              const safeSelectedOrgId = normalizeOrganisationId(selectedOrg.id);
              if (safeSelectedOrgId) {
                user = {
                  ...user,
                  organisationId: safeSelectedOrgId,
                  organisationName: selectedOrg.name,
                  orgType: selectedOrg.industry ?? selectedOrg.orgType,
                };
                console.log("DEBUG: User updated with org from API:", user);
                // Save to localStorage as backup
                tokenStorage.setUserData({
                  organisationId: safeSelectedOrgId,
                  organisationName: selectedOrg.name,
                  orgType: selectedOrg.industry ?? selectedOrg.orgType,
                });
              }
            }
          } catch (err) {
            if (isAxiosError(err) && err.response?.status === 401) {
              // The backend no longer accepts this token — treat the visitor as logged out, without
              // redirecting. Protected pages still send them to /log-in through their route guard.
              tokenStorage.clear();
              setState({ status: "unauthenticated", user: null });
              return;
            }
            console.error("DEBUG: Failed to fetch organisations from API:", err);
            // If org fetch fails, restore from localStorage cache
            const cachedUserData = tokenStorage.getUserData();
            console.log("DEBUG: Attempting to restore from cache:", cachedUserData);
            if (cachedUserData) {
              user = {
                ...user,
                organisationId: cachedUserData.organisationId,
                organisationName: cachedUserData.organisationName,
                orgType: cachedUserData.orgType as OrgType,
              };
              console.log("DEBUG: User restored from cache:", user);
            }
          }

          console.log("DEBUG: Setting authenticated state with user:", user);
          setState({ status: "authenticated", user });
          // Log what's actually in localStorage after initialization
          if (typeof window !== "undefined") {
            console.log("DEBUG: localStorage content:", {
              accessToken: window.localStorage.getItem("auditinsight.accessToken") ? "EXISTS" : "MISSING",
              userData: window.localStorage.getItem("auditinsight.userData"),
            });
          }
          return;
        }
      } catch (err) {
        // Malformed token — fall through to unauthenticated
        console.error("DEBUG: Token validation failed:", err);
      }
    }
    console.log("DEBUG: No valid session, clearing and logging out");
    tokenStorage.clear();
    setState({ status: "unauthenticated", user: null });
  }, []);

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  // ── login ──────────────────────────────────────────────────────

  const login = useCallback(
    async (credentials: LoginRequest): Promise<{ redirectTo: string }> => {

      // ── Dev bypass ────────────────────────────────────────────────
      // If NEXT_PUBLIC_DEV_AUTH=true, check dummy credentials first.
      // Returns null when the email is not in the dummy table so we
      // fall through to the real API automatically.
      if (IS_DEV) {
        const devResult = tryDevLogin(
          credentials.username,
          credentials.password
        );
        if (devResult) {
          tokenStorage.setTokens(devResult.token);
          const payload = jwtDecode<JwtPayload & { orgType?: OrgType; donorScope?: string | null }>(devResult.token);
          const user: User = {
            ...buildUserFromJwt(payload),
            fullName:           devResult.fullName,
            organisationName:   devResult.organisationName,
            orgType:            devResult.orgType,
            donorScope:         devResult.donorScope ?? null,
            mustChangePassword:  devResult.mustChangePassword,
          };
          // Save user data to localStorage for persistence across page refreshes
          if (user.organisationId) {
            tokenStorage.setUserData({
              organisationId: user.organisationId,
              organisationName: user.organisationName || "",
              orgType: user.orgType || "PRIVATE",
            });
          }
          setState({ status: "authenticated", user });
          if (user.mustChangePassword)      return { redirectTo: "/reset-password" };
          if (user.role === "SYSTEM_ADMIN") return { redirectTo: "/admin/organizations" };
          if (user.orgType === "NGO")       return { redirectTo: "/ngo-dashboard" };   // → (ngo) group
          return { redirectTo: "/dashboard" };                                          // → (mse) group
        }
      }

      // ── Real API ──────────────────────────────────────────────────
      const { data } = await apiClient.post<LoginApiResponse>(
        "/auth/login",
        credentials
      );

      tokenStorage.setTokens(data.token);

      const payload = jwtDecode<JwtPayload>(data.token);
      let user: User = {
        ...buildUserFromJwt(payload),
        mustChangePassword: data.mustChangePassword,
      };

      // Always fetch available organisations to determine onboarding status and orgType.
      try {
        const { data: orgs } = await apiClient.get<OrganisationApiResponse[]>("/organisations");
        const safeOrgId = normalizeOrganisationId(user.organisationId);
        const safeOrgs = orgs.filter((org) => normalizeOrganisationId(org.id));
        const selectedOrg = safeOrgId
          ? (safeOrgs.find((org) => normalizeOrganisationId(org.id) === safeOrgId) ?? safeOrgs[0])
          : safeOrgs[0];
        if (selectedOrg) {
          const safeSelectedOrgId = normalizeOrganisationId(selectedOrg.id);
          const orgName = selectedOrg.name || "";
          const orgType = selectedOrg.industry ?? selectedOrg.orgType;
          if (safeSelectedOrgId) {
            user = {
              ...user,
              organisationId: safeSelectedOrgId,
              organisationName: orgName,
              orgType: orgType as OrgType,
            };
            // Save to localStorage for persistence across page refreshes
            tokenStorage.setUserData({
              organisationId: safeSelectedOrgId,
              organisationName: orgName,
              orgType: orgType,
            });
          }
        }
        setState({ status: "authenticated", user });

        if (data.mustChangePassword) return { redirectTo: "/reset-password" };
        if (user.role === "SYSTEM_ADMIN") return { redirectTo: "/admin/organizations" };
        if (!selectedOrg) return { redirectTo: "/onboarding" };
        if (user.orgType === "NGO") return { redirectTo: "/ngo-dashboard" };
        return { redirectTo: "/dashboard" };
      } catch {
        setState({ status: "authenticated", user });
        if (data.mustChangePassword) return { redirectTo: "/reset-password" };
        if (user.role === "SYSTEM_ADMIN") return { redirectTo: "/admin/organizations" };
        return { redirectTo: "/dashboard" };
      }
    },
    []
  );

  // ── logout ─────────────────────────────────────────────────────

  const logout = useCallback(() => {
    tokenStorage.clear();
    setState({ status: "unauthenticated", user: null });
  }, []);

  const completeOnboarding = useCallback(
    (org: { organisationId: string; organisationName: string; orgType: OrgType }) => {
      const safeOrgId = normalizeOrganisationId(org.organisationId);
      if (!safeOrgId) return;
      // Save to localStorage for persistence across page refreshes
      tokenStorage.setUserData({
        organisationId: safeOrgId,
        organisationName: org.organisationName,
        orgType: org.orgType,
      });
      setState((prev) => {
        if (!prev.user) return prev;
        return {
          ...prev,
          user: {
            ...prev.user,
            organisationId: safeOrgId,
            organisationName: org.organisationName,
            orgType: org.orgType,
          },
        };
      });
    },
    []
  );

  const completePasswordReset = useCallback(() => {
    setState((prev) => {
      if (!prev.user) return prev;
      return { ...prev, user: { ...prev.user, mustChangePassword: false } };
    });
  }, []);

  // ── Full-screen loader while initializing ──────────────────────
  // Pages always render (also on the server), so public pages reach search engines and link previews with their
  // content. App pages wait for the login check in their own layouts; the loader covers them meanwhile.

  return (
    <AuthContext.Provider value={{ ...state, login, logout, completeOnboarding, completePasswordReset }}>
      {children}
      {state.status === "loading" && !isPublicPath(pathname) && <AuthLoadingScreen />}
    </AuthContext.Provider>
  );
}

// ── Public pages ───────────────────────────────────────────────────

/** Pages anyone can open without logging in; they render straight away instead of behind the loader. */
const PUBLIC_PATHS = ["/", "/log-in", "/sign-up", "/forgot-password", "/verify-otp", "/features", "/resources"];
const PUBLIC_PREFIXES = ["/sign/", "/features/", "/resources/"];

export function isPublicPath(pathname: string | null): boolean {
  if (!pathname) return false;
  return PUBLIC_PATHS.includes(pathname) || PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

// ── Loading screen ─────────────────────────────────────────────────

function AuthLoadingScreen() {
  return (
    <div style={{ position: "fixed", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#f8fafc", zIndex: 9999, gap: 16 }}>
      <style>{`
        @keyframes ai-spin  { to { transform: rotate(360deg); } }
        @keyframes ai-pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>
      <div style={{ width: 44, height: 44, borderRadius: "50%", border: "3px solid #e2e8f0", borderTopColor: "#1e3a8a", animation: "ai-spin 0.75s linear infinite" }} />
      <span style={{ fontSize: 13, color: "#94a3b8", fontWeight: 500, animation: "ai-pulse 1.5s ease-in-out infinite" }}>
        Loading AuditInsight…
      </span>
    </div>
  );
}

// ── Hooks ──────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  return useContext(AuthContext);
}

export function useRequiredUser(): User {
  const { user, status } = useAuth();
  if (status !== "authenticated" || !user) {
    throw new Error("useRequiredUser() called outside an authenticated context");
  }
  return user;
}


