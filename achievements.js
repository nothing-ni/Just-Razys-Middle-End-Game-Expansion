window.JRM_EGE_Modules = window.JRM_EGE_Modules || {};

(function () {
  const STORAGE_KEY = 'JRM_EGE_Achievements_Backup';

  // Helper: creates the achievement AND tags it so saveAchievements ALWAYS finds it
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
    if (link) ach.icon.push(link)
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

  function persistBackup() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(getSavedMap()));
    } catch (_) {}
  }

  function readBackup() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch (_) {
      return {};
    }
  }

  window.JRM_EGE_Modules.saveAchievements = function () {
    const saved = getSavedMap();
    persistBackup();
    return saved;
  };

  window.JRM_EGE_Modules.loadAchievements = function (saved) {
    const merged = Object.assign({}, readBackup(), saved || {});
    for (const key in Game.Achievements) {
      const ach = Game.Achievements[key];
      if (ach && ach.isJrm && merged[ach.name]) {
        ach.won = 1; // Set directly so it doesn't spam popups on load!
      }
    }
    Game.recalculateGains = 1;
  };

  window.JRM_EGE_Modules.initAchievements = function () {
  const version =
    (JRM_EGE && (JRM_EGE.version || JRM_EGE.verison)) || "0.0.1";
  const ccSheet =
    `https://nothing-ni.github.io/Razys-Middle-End-Game-Expansion/assets/spritesheets/achievements/spritesheet${version}.png`;
    
  //Normal Achievements
  makeJrmAchievement(
    "Oddly Specific",
    "Have <b>437 or more cookies</b> in your bank.<q>Why 437? We dont know.</q>",
    [2, 0],
    "normal",
    500000.640,
    ccSheet
  )

  makeJrmAchievement(
    "Breaking News!",
    "Read a headline from <b>Razy's Middle/End Game Expansion.</b><q>A massive QoL for the News Tickers out there!</q>",
    [27, 7],
    "normal",
    11000.539,
  )

  makeJrmAchievement(
    "Tabloid Addiction+",
    "Click on the <b>news ticker 100 times.</b><q>Are you sure that the News Ticker is Youtube?</q>",
    [1, 1],
    "normal",
    11000.244,
    ccSheet
  )

  makeJrmAchievement(
    "Doomscroller",
    "Click on the <b>News Ticker 200 times.</b><q>There's no scroll button! Why is this achievement called doomscroller??</q>",
    [2, 1],
    "normal",
    11000.245,
    ccSheet
  )

  makeJrmAchievement(
    "Cursed Fever",
    "Get a <b>Cursed Finger</b> effect.<q>If symptoms persist, consult your doctor.</q>",
    [1, 2],
    "normal",
    19990.596,
    ccSheet
  )

  makeJrmAchievement(
    "Perfectly Balanced",
    "Own the <b>exact same number</b> of every building (at least 100 of each).<q>As all bakeries should be.</q>",
    [2, 2],
    "normal",
    7000.065,
    ccSheet
  )

  makeJrmAchievement(
    "Click Maniac",
    "Click the Big Cookie <b>50,000 times</b>.<q>Your mouse button is filing a formal complaint.</q>",
    [0, 1],
    "normal",
    1050.033,
    ccSheet
  )

  makeJrmAchievement(
    "Modded & Proud",
    "Bake <b>1 quintillion cookies</b> with JRM/EGE active.<q>Vanilla is great, but extra toppings are better.</q>",
    [11, 5],
    "normal",
    100.10
  )
  //Shadow Achievements
  makeJrmAchievement(
    "Party Frenzy",
    "Have <b>all frenzies at once. </b> (Including Dragonflight and Dragon Harvest)<q>Holy macaroni, how is this possible??</q>",
    [27, 6],
    "shadow",
    100000.325
  )

  makeJrmAchievement(
    "Hardcore Mode",
    "Reach <b>1 million cookies</b> without <b>any upgrades or buildings.</b><q>How is your hand still alive at this point?</q>",
    [12, 6],
    "shadow",
    35000.263
  )

  makeJrmAchievement(
    "True Clicker",
    "Reach <b>1 billion cookies</b> in Born Again mode with <b>no buildings</b> (upgrades allowed).<q>Who needs grandmas when you have carpal tunnel?</q>",
    [0, 14],
    "shadow",
    35000.264
  );

  makeJrmAchievement(
    "Golden Salvation",
    "Click <b>77 Golden Cookies</b> during a single Born Again run with <b>0 buildings and 0 upgrades</b>.<q>Praying to RNGesus for another Lucky! drop.</q>",
    [10, 14],
    "shadow",
    100000.326
  );

  makeJrmAchievement(
    "Really True Neverclick",
    "Make <b>1 billion</b> cookies with <b>no</b> cookie clicks. <q>Boy, i am really lazy to click.</q>",
    [12, 0],
    "shadow",
    31000.079
  )

  makeJrmAchievement(
    "No-Help Ascension",
    "Ascend with at least <b>1 Prestige level</b> in Born Again mode without ever buying an upgrade.<q>Pure willpower, zero shortcuts.</q>",
    [21, 6],
    "shadow",
    35000.265
  );

  makeJrmAchievement(
    "A Really Good Reader",
    "Click on the <b>news ticker 500 times.</b><q>Read all of the headlines yet? It looks like you'll get bored reading it soon.</q>",
    [0, 2],
    "shadow",
    36000.368,
    ccSheet
  )

  makeJrmAchievement(
    "Really Perfectly Balanced",
    "Own the <b>exact same number</b> of every building (at least 100 of each) in Born Again mode.<q>Serious dedication out there!</q>",
    [2, 7],
    "shadow",
    30000.208
  )

  makeJrmAchievement(
    "Penny Pincher",
    "Have at least <b>1 trillion cookies</b> in your bank while spending less than <b>1 million</b> on buildings.<q>Hoarding level: dragon.</q>",
    [32, 4],
    "shadow",
    36000.368
  )

  makeJrmAchievement(
    "Speed Baking IV",
    "Bake 1M cookies in <b>on/under 6m 40s</b>.<q>Like this is a world record thing, if its like less than 6m 50s, bro should join Speedrun.com.</q>",
    [0, 0],
    "shadow",
    30600.096,
    ccSheet
  )

  makeJrmAchievement(
    "Speed Baking V",
    "Bake 1M cookies in <b>on/under 3m 46s</b>.<q>Like heres the thing, i dont know if your cheating or not, but if you are not cheating, go touch some grass or join Speedrun.com.</q>",
    [1, 0],
    "shadow",
    30600.097,
    ccSheet
  )  

  
    // 2. Checks
    Game.registerHook("check", function () {
      const modTickers = window.JRM_EGE_Modules.tickers || [];
      const inBornAgain = Game.ascensionMode === 1;
      const elapsedMs = Date.now() - Game.startDate;

      // Normal Achievements
      if (Math.floor(Game.cookies) >= 437) Game.Win("Oddly Specific");
      if (modTickers.includes(Game.Ticker)) Game.Win("Breaking News!");
      if (Game.TickerClicks >= 100) Game.Win("Tabloid Addiction+");
      if (Game.TickerClicks >= 200) Game.Win("Doomscroller");
      if (Game.hasBuff("Cursed Finger")) Game.Win("Cursed Fever");
      if (Game.cookieClicks >= 50000) Game.Win("Click Maniac");
      if (Game.cookiesEarned >= 1e18) Game.Win("Modded & Proud");

      // Building Balance (Normal + Shadow)
      const amts = Game.ObjectsById.map((b) => b.amount);
      if (amts[0] >= 100 && amts.every((a) => a === amts[0])) {
        Game.Win("Perfectly Balanced");
        if (inBornAgain) Game.Win("Really Perfectly Balanced");
      }

      // Shadow Achievements
      const allFrenzies = ["Frenzy", "Click frenzy", "Elder frenzy", "Dragon Harvest", "Dragonflight"];
      const hasBuildingSpecial = Object.values(Game.buffs).some(
        (buff) => buff.type && buff.type.name === "building buff"
      );
      if (allFrenzies.every((name) => Game.hasBuff(name)) && hasBuildingSpecial) {
        Game.Win("Party Frenzy");
      }

      if (inBornAgain && Game.BuildingsOwned === 0) {
        if (Game.UpgradesOwned === 0 && Game.cookiesEarned >= 1e6) Game.Win("Hardcore Mode");
        if (Game.cookiesEarned >= 1e9) Game.Win("True Clicker");
        if (Game.UpgradesOwned === 0 && Game.goldenClicksLocal >= 77) Game.Win("Golden Salvation");
      }

      if (inBornAgain && Game.cookieClicks === 0 && Game.cookiesEarned >= 1e9) {
        Game.Win("Really True Neverclick");
      }  

      if (Game.TickerClicks >= 500) Game.Win("A Really Good Reader");

      if (inBornAgain && Game.cookies >= 1e12 && (Game.cookiesEarned - Game.cookies) < 1e6) {
        Game.Win("Penny Pincher");
      }

      if (inBornAgain && Game.cookiesEarned >= 1e6) {
        // 6m 50s = 400,000 ms
        if (elapsedMs <= 410000) {
          Game.Win("Speed Baking IV");
        }

        // 3m 46s = 226,000 ms
        if (elapsedMs <= 226000) {
          Game.Win("Speed Baking V");
        }
      }
    });

  // Triggered when the player actually ascends
  const origAscend = Game.Ascend;
  Game.Ascend = function (bypass) {
    if (Game.ascensionMode === 1 && Game.UpgradesOwned === 0) {
      const chipsOnAscend = Math.floor(
        Game.HowMuchPrestige(Game.cookiesReset + Game.cookiesEarned) - Game.HowMuchPrestige(Game.cookiesReset)
      );
      if (chipsOnAscend >= 1) {
        Game.Win("No-Help Ascension");
      }
    }
    return origAscend.apply(this, arguments);
  };
    
    // 3. Immediately restore any saved unlocks BEFORE your unlock checks run!
    window.JRM_EGE_Modules.loadAchievements(window._jrmPendingAchSave);

    // 4. Hook Game.Win so whenever a JRM achievement is won, it immediately backs up
    if (!Game._jrmWinHooked) {
      Game._jrmWinHooked = true;
      const origWin = Game.Win;
      Game.Win = function (what) {
        const res = origWin.apply(this, arguments);
        if (typeof what === 'string' && Game.Achievements[what]?.isJrm) {
          persistBackup();
        } else if (Array.isArray(what)) {
          if (what.some(n => Game.Achievements[n]?.isJrm)) persistBackup();
        }
        return res;
      };
    }
  };
})();
