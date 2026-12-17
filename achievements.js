window.JRM_EGE_Modules.initAchievements = function () {
  const version =
    (JRM_EGE && (JRM_EGE.version || JRM_EGE.verison)) || "0.0.1";
  const ccSheet =
    `https://nothing-ni.github.io/Razys-Middle-End-Game-Expansion/assets/spritesheet${version}.png`;

  // Normal Achievements
  makeJrmAchievement(
    "Oddly Specific",
    "Have <b>437 or more cookies</b> in your bank.<q>Why 437? We dont know.</q>",
    [0, 1],
    "normal",
    500000.640,
    ccSheet
  );

  makeJrmAchievement(
    "Tabloid Addiction+",
    "Click on the <b>news ticker 100 times.</b><q>Are you sure that the News Ticker is Youtube?</q>",
    [27, 7],
    "normal",
    11000.244,
    ccSheet
  );

  makeJrmAchievement(
    "Doomscroller",
    "Click on the <b>News Ticker 200 times.</b><q>There's no scroll button! Why is this achievement called doomscroller??</q>",
    [27, 7],
    "normal",
    11000.245,
    ccSheet
  );

  makeJrmAchievement(
    "Cursed Fever",
    "Get a <b>Cursed Finger</b> effect.<q>If symptoms persist, consult your doctor.</q>",
    [15, 5],
    "normal",
    19990.596,
    ccSheet
  );

  makeJrmAchievement(
    "Perfectly Balanced",
    "Own the <b>exact same number</b> of every building (at least 100 of each).<q>As all bakeries should be.</q>",
    [2, 7],
    "normal",
    7000.065,
    ccSheet
  );

  makeJrmAchievement(
    "Click Maniac",
    "Click the Big Cookie <b>50,000 times</b>.<q>Your mouse button is filing a formal complaint.</q>",
    [0, 35],
    "normal",
    1050.033,
    ccSheet
  );

  // Shadow Achievements
  makeJrmAchievement(
    "A Really Good Reader",
    "Click on the <b>news ticker 500 times.</b><q>Read all of the headlines yet? It looks like you'll get bored reading it soon.</q>",
    [22, 12],
    "shadow",
    36000.368,
    ccSheet
  );

  makeJrmAchievement(
    "Speed Baking IV",
    "Bake 1M cookies in <b>on/under 6m 40s</b>.<q>Like this is a world record thing, if its like less than 6m 50s, bro should join Speedrun.com.</q>",
    [0, 0],
    "shadow",
    30600.096,
    ccSheet
  );

  makeJrmAchievement(
    "Speed Baking V",
    "Bake 1M cookies in <b>on/under 3m 46s</b>.<q>Like heres the thing, i dont know if your cheating or not, but if you are not cheating, go touch some grass or join Speedrun.com.</q>",
    [1, 0],
    "shadow",
    30600.097,
    ccSheet
  );

  // Keep your remaining achievements with or without `ccSheet` depending on whether
  // their `[x, y]` coordinates point to your custom sheet or vanilla icons.
