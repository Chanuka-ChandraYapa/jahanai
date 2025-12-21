const API_BASE_URL =
  typeof Config !== "undefined"
    ? Config.API_BASE_URL
    : "http://localhost:8000/api";

const ApiService = {
  getAccessToken: function () {
    return localStorage.getItem("access_token");
  },

  getRefreshToken: function () {
    return localStorage.getItem("refresh_token");
  },

  setTokens: function (access, refresh) {
    localStorage.setItem("access_token", access);
    localStorage.setItem("refresh_token", refresh);
  },

  clearTokens: function () {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
  },

  setUser: function (user) {
    localStorage.setItem("user", JSON.stringify(user));
  },

  getUser: function () {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: function () {
    return !!this.getAccessToken();
  },

  request: async function (endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;

    const headers = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    const token = this.getAccessToken();
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (response.status === 401 && this.getRefreshToken()) {
        const refreshed = await this.refreshToken();
        if (refreshed) {
          headers["Authorization"] = `Bearer ${this.getAccessToken()}`;
          const retryResponse = await fetch(url, { ...options, headers });
          return await retryResponse.json();
        } else {
          this.logout();
          throw new Error("Session expired. Please login again.");
        }
      }

      const data = await response.json();

      if (!response.ok) {
        throw data;
      }

      return data;
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  },

  refreshToken: async function () {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/refresh/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh: this.getRefreshToken() }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("access_token", data.access);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  },

  login: async function (email, password) {
    const response = await fetch(`${API_BASE_URL}/auth/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw data;
    }

    this.setTokens(data.access, data.refresh);
    this.setUser(data.user);

    return data;
  },

  register: async function (userData) {
    const response = await fetch(`${API_BASE_URL}/auth/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw data;
    }

    return data;
  },

  logout: function () {
    this.clearTokens();
    window.location.reload();
  },

  getUserProfile: async function () {
    return await this.request("/user/profile/");
  },

  updateUserProfile: async function (profileData) {
    return await this.request("/user/profile/", {
      method: "PUT",
      body: JSON.stringify(profileData),
    });
  },

  getNotificationSettings: async function () {
    return await this.request("/user/notifications/");
  },

  updateNotificationSettings: async function (settingsData) {
    return await this.request("/user/notifications/", {
      method: "PUT",
      body: JSON.stringify(settingsData),
    });
  },

  getThemeSettings: async function () {
    return await this.request("/user/theme/");
  },

  updateThemeSettings: async function (settingsData) {
    return await this.request("/user/theme/", {
      method: "PUT",
      body: JSON.stringify(settingsData),
    });
  },

  getPrivacySettings: async function () {
    return await this.request("/user/privacy/");
  },

  updatePrivacySettings: async function (settingsData) {
    return await this.request("/user/privacy/", {
      method: "PUT",
      body: JSON.stringify(settingsData),
    });
  },
};
