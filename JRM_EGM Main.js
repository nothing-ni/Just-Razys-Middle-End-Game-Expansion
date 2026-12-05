const LastCompatibleVersion = 2.058;

Game.registerMod("jrm_ege", {
  init: function () {
    if (Game.version !== LastCompatibleVersion) {
      const warningMsg = `This version of JRM/EGE might be unstable, since you're playing on version ${Game.version}. Version ${LastCompatibleVersion} is the most stable. Use this at your own risk—bugs, shifts, or something else might happen...`;

      console.warn(`WARNING: ${warningMsg}`);
      Game.Notify("Warning!", warningMsg, [1, 7], 12); // stays on screen for 12 seconds
    }

    // Load or initialize JRM/EGE modules here...
  },

  save: function () {
    return JSON.stringify({});
  },

  load: function (str) {
    // Restore saved JRM/EGE data here...
  }
});
