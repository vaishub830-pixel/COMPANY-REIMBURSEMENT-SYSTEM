const Storage = {
  get(key, defaultValue = null) {
    try {
      const value = localStorage.getItem(key);

      if (value === null) {
        return defaultValue;
      }

      return JSON.parse(value);
    } catch (error) {
      console.error(`Unable to read ${key} from local storage:`, error);
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Unable to save ${key} to local storage:`, error);
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Unable to remove ${key} from local storage:`, error);
      return false;
    }
  },

  clear() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error("Unable to clear local storage:", error);
      return false;
    }
  },

  getUser() {
    return this.get("user", null);
  },

  setUser(user) {
    return this.set("user", user);
  },

  removeUser() {
    return this.remove("user");
  },

  getToken() {
    return this.get("token", null);
  },

  setToken(token) {
    return this.set("token", token);
  },

  removeToken() {
    return this.remove("token");
  },

  clearAuth() {
    this.removeUser();
    this.removeToken();
    this.remove("role");
  }
};

export default Storage;