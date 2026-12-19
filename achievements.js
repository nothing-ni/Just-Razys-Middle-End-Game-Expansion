window.JRM_EGE_Modules = window.JRM_EGE_Modules || {};

(function () {
  const STORAGE_KEY = 'JRM_EGE_Achievements_Backup';

  function makeJrmAchievement(name, desc, icon = [0, 0], pool = "", order = 0, link = "") {
    if (Game.Achievements[name]) {
      Game.Achievements[name].isJrm = true;
      return Game.Achievements[name];
    }
    const ach = new Game.Achievement(name, desc, icon);
    ach.baseDesc = desc;
    ach.ddesc = desc;
    ach.isJrm = true;
    if (pool) ach.pool = pool;
    if (order) ach.order = order;
    if (link) ach.icon.push(link);
    return ach;
  }

  function getSavedMap() {
    const saved = {};
    for (const key in Game.Achievements) {
      const ach = Game.Achievements[key];
      if (ach && ach.isJrm && ach.won) {
        saved[ach.name] = 1;
      }
    }
    return saved;
  }

  function clearBackup() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  }

  // Only returns the map for Cookie Clicker's own mod save string
  window.JRM_EGE_Modules.saveAchievements = function () {
    return getSavedMap();
  };

  // Strict per-save load: never pulls from global localStorage
  window.JRM_EGE_Modules.loadAchievements = function (saved) {
    const data = saved && typeof saved === 'object' ? saved : {};
    for (const key in Game.Achievements) {
      const ach = Game.Achievements[key];
      if (ach && ach.isJrm) {
        ach.won = data[ach.name] ? 1 : 0;
      }
    }
    Game.recalculateGains = 1;
  };

  // Clear any legacy backup left behind in localStorage
  clearBackup();

  window.JRM_EGE_Modules.initAchievements = function () {
    // ... all your makeJrmAchievement(...) calls stay exactly the same ...

    // Also wipe custom achievements when the player does a Hard Reset (Wipe Save)
    if (!Game._jrmHardResetHooked && typeof Game.HardReset === 'function') {
      Game._jrmHardResetHooked = true;
      const origHardReset = Game.HardReset;
      Game.HardReset = function (bypass) {
        const res = origHardReset.apply(this, arguments);
        // Only clear on actual wipe (bypass == 2 or confirmed reset)
        if (bypass === 2) {
          window.JRM_EGE_Modules.loadAchievements({});
          clearBackup();
        }
        return res;
      };
    }

    // Restore strictly from the pending mod save (or empty {} on a fresh save)
    window.JRM_EGE_Modules.loadAchievements(window._jrmPendingAchSave || {});
  };
})();
