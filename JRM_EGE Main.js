const LastCompatibleVersion = 2.058;
const baseUrl = "https://nothing-ni.github.io/Just-Razys-Middle-End-Game-Expansion"; // update if your repo name differs

var JRM_EGE = {
  baseUrl: baseUrl,
  branch: "Main-",
  version: "0.0.4",
};

window.JRM_EGE_Modules = window.JRM_EGE_Modules || {};

function loadExtraScript(url, onDone) {
  const script = document.createElement("script");
  script.src = url + "?v=" + Date.now();
  script.onload = () => {
    if (typeof onDone === "function") onDone();
  };
  script.onerror = () => {
    console.error("Failed to load JRM/EGE module:", url);
    if (typeof onDone === "function") onDone(); // still advance so init isn't stuck forever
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
    loadExtraScript(baseUrl + "/" + file + "?v=" + Date.now(), () => {
      completed++;
      if (completed === filenames.length) {
        onAllLoaded();
      }
    });
  }
}

loadScriptsInParallel(["achievements.js", "newsTickers.js"], function () {
  Game.registerMod("jrm_ege", {
    init: function () {
      if (Game.version !== LastCompatibleVersion) {
        const warningMsg = `This version of JRM/EGE might be unstable, since you're playing on version ${Game.version}. Version ${LastCompatibleVersion} is the most stable. Use this at your own risk—bugs, shifts, or something else might happen...`;
        console.warn(`WARNING: ${warningMsg}`);
        Game.Notify("Warning!", warningMsg, [1, 7], 12);
      }

      if (window.JRM_EGE_Modules.initAchievements) {
        window.JRM_EGE_Modules.initAchievements(this);
      }

      if (window.JRM_EGE_Modules.initNewsTickers) {
        window.JRM_EGE_Modules.initNewsTickers(this);
      }
    },

    save: function () {
      return JSON.stringify({});
    },

    load: function (str) {
      // Restore saved data later
    }
  });
});
