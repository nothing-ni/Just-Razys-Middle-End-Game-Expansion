const LastCompatibleVersion = 2.058;
const baseUrl = "https://nothing-ni.github.io/Just-Razys-Middle-End-Game-Expansion";

var JRM_EGE = {
  baseUrl: baseUrl,
  branch: "Main-",
  version: "0.0.4",
};

window.JRM_EGE_Modules = window.JRM_EGE_Modules || {};
let pendingSaveData = null;

function loadExtraScript(url, onDone) {
  const script = document.createElement("script");
  script.src = url + "?v=" + Date.now();
  script.onload = () => { if (typeof onDone === "function") onDone(); };
  script.onerror = () => {
    console.error("Failed to load JRM/EGE module:", url);
    if (typeof onDone === "function") onDone();
  };
  document.head.appendChild(script);
}

function loadScriptsInParallel(filenames, onAllLoaded) {
  if (!filenames.length) {
    onAllLoaded();
    return;
  }
  let completed = 0;
  for (const file of filenames) {
    loadExtraScript(baseUrl + "/" + file, () => {
      completed++;
      if (completed === filenames.length) onAllLoaded();
    });
  }
}

function applySavedData(data) {
  if (!data) return;
  if (data.achievements && window.JRM_EGE_Modules.loadAchievements) {
    window.JRM_EGE_Modules.loadAchievements(data.achievements);
  }
  if (data.heavenlyUpgrades && window.JRM_EGE_Modules.heavenlyUpgrades?.load) {
    window.JRM_EGE_Modules.heavenlyUpgrades.load(data.heavenlyUpgrades);
  }
}

// Register synchronously right away so Game.LoadSave ALWAYS triggers load(str)!
Game.registerMod("jrm_ege", {
  init: function () {
    const modInstance = this;

    if (Game.version !== LastCompatibleVersion) {
      const warningMsg = `This version of JRM/EGE might be unstable, since you're playing on version ${Game.version}. Version ${LastCompatibleVersion} is the most stable. Use this at your own risk—bugs, shifts, or something else might happen...`;
      console.warn(`WARNING: ${warningMsg}`);
      Game.Notify("Warning!", warningMsg, [1, 7], 12);
    }

    loadScriptsInParallel(["achievements.js", "newsTickers.js", "heavenlyUpgrades.js"], function () {
      if (window.JRM_EGE_Modules.initAchievements) {
        window.JRM_EGE_Modules.initAchievements(modInstance);
      }
      if (window.JRM_EGE_Modules.initNewsTickers) {
        window.JRM_EGE_Modules.initNewsTickers(modInstance);
      }
      if (window.JRM_EGE_Modules.heavenlyUpgrades?.init) {
        window.JRM_EGE_Modules.heavenlyUpgrades.init();
      }

      // Now that all modules exist, apply any save data that arrived earlier!
      if (pendingSaveData) {
        applySavedData(pendingSaveData);
      }
    });
  },

  save: function () {
    return JSON.stringify({
      achievements: window.JRM_EGE_Modules.saveAchievements
        ? window.JRM_EGE_Modules.saveAchievements()
        : (pendingSaveData?.achievements || {}),
      heavenlyUpgrades: window.JRM_EGE_Modules.heavenlyUpgrades?.save
        ? window.JRM_EGE_Modules.heavenlyUpgrades.save()
        : (pendingSaveData?.heavenlyUpgrades || {})
    });
  },

  load: function (str) {
    if (!str) return;
    try {
      pendingSaveData = JSON.parse(str);
      applySavedData(pendingSaveData);
    } catch (e) {
      console.error("[JRM_EGE] Error loading mod save:", e);
    }
  }
});
