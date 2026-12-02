import { create } from "zustand";
import { apiFetch } from "@/utils/apiClient";
import { CredentialResponse } from "@react-oauth/google";
import { baseURL } from "@/utils/env";
import { LoginInputs, User } from "./type";

interface AuthState {
  accessToken: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isAuthChecked: boolean;
  signedUp: boolean;
  setSignedUp: (value: boolean) => void;
  authError: string | null;
  clearAuthError: () => void;

  loadingAuth: boolean;

  login: (data: LoginInputs) => Promise<void>;
  googleLogin: (credentialResponse: CredentialResponse) => Promise<void>;
  signup: (data: LoginInputs) => Promise<void>;
  logout: () => Promise<void>;
  refreshAccessToken: () => Promise<boolean>;
  fetchUser: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

// Shared promise so that refreshes requested at the same time in this tab
// reuse one network request.
let refreshInFlight: Promise<boolean> | null = null;

/**
 * Runs the refresh while holding a cross-tab lock (Web Locks API), so two tabs
 * never send the same, about-to-be-rotated cookie at once. A tab that waited
 * for the lock sends the cookie the previous tab just received.
 */
const runRefreshOnce = (refresh: () => Promise<boolean>): Promise<boolean> =>
  typeof navigator !== "undefined" && navigator.locks
    ? navigator.locks.request("kanban-refresh-token", refresh)
    : refresh();

const errorMessage = (err: unknown, fallback: string) => {
  // fetch() rejects with a TypeError when the server can't be reached.
  if (err instanceof TypeError) return "Can't reach the server. Check your connection and try again.";
  return err instanceof Error && err.message ? err.message : fallback;
};

const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: null,
  user: null,
  isAuthenticated: false,
  isAuthChecked: false,
  signedUp: false,
  setSignedUp: (value: boolean) => set({ signedUp: value }),
  authError: null,
  clearAuthError: () => set({ authError: null }),

  loadingAuth: false,

  login: async (data) => {
    set({ loadingAuth: true, authError: null });
    try {
      const response = await apiFetch(
        "/login",
        {
          method: "POST",
          body: JSON.stringify(data),
        },
        false,
      );

      set({
        accessToken: response.accessToken,
        user: response.user,
        isAuthenticated: true,
      });
    } catch (err) {
      set({ authError: errorMessage(err, "Login failed.") });
    } finally {
      set({ loadingAuth: false });
    }
  },

  googleLogin: async (token) => {
    set({ loadingAuth: true, authError: null });
    try {
      const response = await apiFetch(
        "/googleAuth",
        {
          method: "POST",
          body: JSON.stringify({ token: token.credential }),
        },
        false,
      );

      set({
        accessToken: response.accessToken,
        user: response.user,
        isAuthenticated: true,
      });
    } catch (err) {
      set({ authError: errorMessage(err, "Google sign-in failed.") });
    } finally {
      set({ loadingAuth: false });
    }
  },

  signup: async (data) => {
    set({ loadingAuth: true, authError: null });
    try {
      await apiFetch(
        "/signup",
        {
          method: "POST",
          body: JSON.stringify(data),
        },
        false,
      );

      set({ signedUp: true });
    } catch (err) {
      set({ authError: errorMessage(err, "Sign up failed.") });
    } finally {
      set({ loadingAuth: false });
    }
  },

  logout: async () => {
    set({ loadingAuth: true });

    try {
      // /logout is a public route: it only needs the refresh-token cookie.
      await apiFetch("/logout", { method: "POST" }, false);
    } catch (err) {
      console.error("Logout request failed:", err);
    } finally {
      // Always clear the local session, even if the request failed.
      set({
        accessToken: null,
        user: null,
        isAuthenticated: false,
        loadingAuth: false,
      });
    }
  },

  refreshAccessToken: () => {
    // The server rotates the refresh token on every call, so concurrent
    // refreshes must be collapsed into one request (see runRefreshOnce).
    if (!refreshInFlight) {
      refreshInFlight = runRefreshOnce(async () => {
        try {
          const res = await fetch(`${baseURL}/refresh-token`, {
            method: "POST",
            credentials: "include",
          });

          const data = await res.json();

          if (!data.user || !data.accessToken) return false;

          set({
            accessToken: data.accessToken,
            user: data.user,
            isAuthenticated: true,
          });

          return true;
        } catch {
          return false;
        }
      }).finally(() => {
        refreshInFlight = null;
      });
    }
    return refreshInFlight;
  },

  fetchUser: async () => {
    try {
      const json = await apiFetch("/me");

      const data = json;

      set({ user: data.user });
    } catch {
      set({ user: null });
    }
  },

  checkAuth: async () => {
    set({ loadingAuth: true });
    const ok = await get().refreshAccessToken();

    if (ok) {
      set({ isAuthenticated: true, isAuthChecked: true, loadingAuth: false });
      await get().fetchUser();
      return;
    }
    set({
      accessToken: null,
      user: null,
      isAuthenticated: false,
      isAuthChecked: true,
      loadingAuth: false,
    });
  },
}));

export default useAuthStore;
