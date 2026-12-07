window.JRM_EGE_Modules = window.JRM_EGE_Modules || {}

window.JRM_EGE_Modules.initAchievements = function (mod) {
  const createdAchievements = [];

  function addAch(name, desc, icon = [0, 0], pool = "", order = 0) {
    const ach = new Game.Achievement(name, desc, icon);
    ach.baseDesc = desc;
    ach.ddesc = desc;
    if (pool) ach.pool = pool; // Use "shadow" for shadow achievements
    if (order) ach.order = order;
    return ach;
  }

  //Normal Achievements
  addAch(
    "Oddly Specific",
    "Have <b>437 cookies</b> in your bank.<q>Why 437? We dont know.</q>",
    [17, 5],
    "normal",
    500000.640
  )

  addAch(
    "Breaking News!",
    "Read a headline from <b>Just Razy's Middle/End Game Expansion.</b><q>A massive QoL for the News Tickers out there!</q>",
    [27, 7],
    "normal",
    11000.539,
  )

  addAch(
    "Tabloid Addiction+",
    "Click on the <b>news ticker 100 times.</b><q>Are you sure that the News Ticker is Youtube?</q>",
    [27, 7],
    "normal",
    11000.244,
  )

  addAch(
    "Doomscroller",
    "Click on the <b>News Ticker 200 times.</b><q>There's no scroll button! Why is this achievement called doomscroller??</q>",
    [27, 7],
    "normal",
    11000.245
  )

  addAch(
    "Cursed Fever",
    "Get a <b>Cursed Finger</b> effect.<q>If symptoms persist, consult your doctor.</q>",
    [15, 5],
    19990.596
  )

  addAch(
    "Perfectly Balanced",
    "Own the <b>exact same number</b> of every building (at least 100 of each).<q>As all bakeries should be.</q>",
    [2, 7],
    "normal",
    7000.065
  )

  addAch(
    "Click Maniac",
    "Click the Big Cookie <b>50,000 times</b>.<q>Your mouse button is filing a formal complaint.</q>",
    [0, 35],
    "normal",
    1050.033
  )

  addAch(
    "Modded & Proud",
    "Bake <b>1 quintillion cookies</b> with JRM/EGE active.<q>Vanilla is great, but extra toppings are better.</q>",
    [11, 5],
    100.10
  )

  //Shadow Achievements
  addAch(
    "Party Frenzy",
    "Have <b>all frenzies at once. </b> (Including Dragonflight and Dragon Harvest)<q>Holy macaroni, how is this possible??</q>",
    [27, 6],
    "shadow",
    100000.325
  )

  addAch(
    "Hardcore Mode",
    "Reach <b>1 million cookies</b> without <b>any upgrades or buildings.</b><q>How is your hand still alive at this point?</q>",
    [12, 6],
    "shadow",
    35000.263
  )

  addAch(
    "True Clicker",
    "Reach <b>1 billion cookies</b> in Born Again mode with <b>no buildings</b> (upgrades allowed).<q>Who needs grandmas when you have carpal tunnel?</q>",
    [0, 14],
    "shadow",
    35000.264
  );

  addAch(
    "Golden Salvation",
    "Click <b>77 Golden Cookies</b> during a single Born Again run with <b>0 buildings and 0 upgrades</b>.<q>Praying to RNGesus for another Lucky! drop.</q>",
    [10, 14],
    "shadow",
    100000.326
  );

  addAch(
    "Really True Neverclick",
    "Make <b>1 billion</b> cookies with <b>no</b> cookie clicks. <q>Boy, i am really lazy to click./q>",
    [12, 0],
    "shadow",
    31000.079
  )

  addAch(
    "No-Help Ascension",
    "Ascend with at least <b>1 Prestige level</b> in Born Again mode without ever buying an upgrade.<q>Pure willpower, zero shortcuts.</q>",
    [21, 6],
    "shadow",
    35000.265
  );

  addAch(
    "A Really Good Reader",
    "Click on the <b>news ticker 500 times.</b><q>Read all of the headlines yet? It looks like you'll get bored reading it soon.</q>",
    [22, 12],
    "shadow",
    36000.368
  )

  addAch(
    "Really Perfectly Balanced",
    "Own the <b>exact same number</b> of every building (at least 100 of each) in Born Again mode.<q>Serious dedication out there!</q>",
    [2, 7],
    "shadow",
    30000.208
  )

  addAch(
    "Penny Pincher",
    "Have at least <b>1 trillion cookies</b> in your bank while spending less than <b>1 million</b> on buildings.<q>Hoarding level: dragon.</q>",
    [32, 4],
    "shadow",
    36000.368
  )

  Game.registerHook("check", function () {
    //Init vars
    const modTickers = window.JRM_EGE_Modules.tickers || [];
    
    //Normal Achievements
    if (Game.cookiesEarned >= 437) {
      Game.Win("Oddly Specific")
    }

    if (modTickers.includes(Game.Ticker)) {
      Game.Win("Breaking News!");
    }

    if (Game.TickerClicks >= 100) {
      Game.Win("Tabloid Addiction+")
    }

    if (Game.TickerClicks >= 200) {
      Game.Win("Doomscroller")
    }

    if (Game.hasBuff("Cursed Finger")) {
      Game.Win("Cursed Fever")
    }
    
    const amounts = Game.ObjectsById.map((b) => b.amount);
    if (amounts[0] >= 100 && amounts.every((a) => a === amounts[0])) {
      Game.Win("Perfectly Balanced");
    }

    if (Game.cookieClicks >= 50000) {
      Game.Win("Click Maniac")
    }

    if (Game.cookiesEarned >= 1e18) {
      Game.Win("Modded & Proud")
    }

    //Shadow Achievements
    // Inside Game.registerHook("check", function () { ... })
    const allFrenzies = [
      "Frenzy",
      "Click frenzy",
      "Elder frenzy",
      "Dragon Harvest",
      "Dragonflight"
    ];

    const hasBuildingSpecial = Object.values(Game.buffs).some(
      (buff) => buff.type && buff.type.name === "building buff"
    );

    if (allFrenzies.every((name) => Game.hasBuff(name)) && hasBuildingSpecial) {
      Game.Win("Party Frenzy");
    }

    if (Game.UpgradesOwned === 0 && Game.BuildingsOwned === 0 && Game.ascensionMode === 1 && Game.cookiesEarned >= 1000000) {
      Game.Win("Hardcore Mode")
    }

    if (Game.UpgradesOwned === 0 && Game.BuildingsOwned === 0 && Game.ascensionMode === 1 && Game.cookiesEarned >= 1000000000) {
      Game.Win("True Clicker")
    }

    if (Game.goldenClicksLocal >= 77 && Game.UpgradesOwned === 0 && Game.BuildingsOwned === 0 && Game.ascensionMode === 1) {
      Game.Win("Golden Salvation")
    }

    if (Game.UpgradesOwned === 0 && Game.ascensionMode === 1) {
      const chipsOnAscend = Math.floor(
        Game.HowMuchPrestige(Game.cookiesReset + Game.cookiesEarned) - Game.HowMuchPrestige(Game.cookiesReset)
      );
      if (chipsOnAscend >= 1) {
        Game.Win("No-Help Ascension")
      }
    }

    if (Game.cookieClicks === 0 && Game.cookiesEarned === 1000000000 && Game.ascensionMode === 1) {
      Game.Win("Really True Neverclick")
    }
    
    if (Game.TickerClicks >= 500) {
      Game.Win("A Really Good Reader")
    }

    if ((Game.cookies >= 1e12 && Game.cookiesEarned - Game.cookies < 1e6) && Game.ascensionMode === 1) {
      Game.Win("Penny Pincher")
    }

    //Nested Check Achievements
    const amounts = Game.ObjectsById.map((b) => b.amount);
    if (amounts[0] >= 100 && amounts.every((a) => a === amounts[0])) {
      Game.Win("Perfectly Balanced");
      if (Game.ascensionMode === 1) {
        Game.Win("Really Perfectly Balanced");
      }
    }
  })
}
