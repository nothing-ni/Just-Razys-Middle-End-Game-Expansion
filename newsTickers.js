window.JRM_EGE_Modules = window.JRM_EGE_Modules || {};

window.JRM_EGE_Modules.initNewsTickers = function (mod) {
  Game.registerHook("ticker", function () {
      const rand = (max) => Math.floor(Math.random() * max) + 1;
      const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
      const baker = Game.bakeryName

      let list = [
        "You are here, alone, in a normal world. Maybe try baking some cookies?"
      ]

      //Conditional: Buildings
      if (Game.Objects["Cursor"].amount >= 1) {
        list.push("The first click to your cookie. The baking begins.");
        list.push(`News: Cursor is tired from making cookies ${Beautify(Game.cookieClicks)} times.`);
        list.push(`News: Cursor retired at just ${rand(100)} clicks old.`);
      }

      if (Game.Objects["Cursor"].amount >= 50) {
        list.push(`News: 'The cursor forms a mouse wheel', says ${baker}.`);
        list.push(`News: ${Beautify(Game.Objects["Cursor"].amount)} cursors being enslaved. ${baker} refuses to explain where the cursors came from.`);
        list.push(`News: ${Beautify(Game.Objects["Cursor"].amount)} cursors have clicked ${Beautify(Game.cookieClicks)} times in their whole life.`);
        list.push(`News: ${Beautify(Game.Objects["Cursor"].amount)} cursors have clicked ${rand(100)} thousand times in under ${rand(5)} hours. ${baker} surprised.`);
      }

      if (Game.Objects["Cursor"].amount >= 100) {
        list.push(`News: 'At this point, ${Game.Objects["Cursor"].amount} cursors forms ${Math.floor(Game.Objects["Cursor"].amount / 50)} mouse wheels.', says ${baker}.`)
      }

      if (Game.Objects["Grandma"].amount >= 1) {
        list.push("News: Grandma elected mayor. Promises more cookies for everyone.");
        list.push("News: Grandma advertises everyone to elect her mayor.");
      }
      if (Game.Objects["Grandma"].amount >= 100) {
        list.push("News: Grandma mayors form union. Demand higher rolling-pin budgets.");
        list.push(`News: Grandma wants more rolling pins. About ${rand(100)} more.`);
        list.push(`News: ${randInt(1000, 5000)} grandmas apply for mayoral office.`);
      }

      if (Game.Objects["Farm"].amount >= 1 && Game.Objects["Farm"].level >= 1) {
        if (Game.Objects["Wizard tower"].level >= 1 && Game.Objects["Temple"].level >= 1) {
          list.push(`News: ${baker} discovers agriculture after mastering religion and magic. Economists uncomfortable. Grandmas interested.`);
        }
        if (Game.Objects["Farm"].level === 1) {
          list.push(`News: ${baker} confused, doesnt know how to level up the Farm. Everyone else also confused.`);
          list.push(`News: ${baker} patienly waiting for 2 more Sugar Lumps to grow, to level up his farm.`);
          list.push(`News: 'Juicy queenbeet impossible at this level', says farmer.`);
        } else {
          list.push(`News: ${baker} patienly waiting for ${1 * Game.Objects["Farm"].level - Game.lumps} more Sugar Lumps to grow, to level up his level ${Game.Objects["Farm"].level} farm.`);
        }
      }

      if (Game.Objects["Wizard tower"].amount >= 1) {
        list.push(`News: ${baker} casts spell not found in official Grimoire. Wizard Tower inspectors baffled.`);
        list.push(`News: ${baker} casts ${rand(20)} spells in under one hour. Wizards shocked.`);
        list.push(`News: New spells such as 'Spawntainious Upgradice' and 'Mavillious Charmidious' have been found in the ancient grimoire. Nobody knows why it's there.`);
      }

      if (Game.Objects["Factory"].amount >= 50) {
        list.push(`News: ${baker} reaches ${Game.Objects["Factory"].amount} factories. Dungeon remains missing.`);
        list.push(`News: Cookie production increases by ${rand(300)}%. Dungeon production unchanged.`);
        list.push(`News: 'When will Dungeons release?' asks person #${rand(1000)}.`);
      }

      // Conditional: Cookie milestones
      if (Game.cookiesEarned >= 437) {
        list.push("News: Scientists discover the mysterious number 437 appearing everywhere.");
        list.push("News: Celebrity accidentally eats 437 cookies. Mathematicians concerned.");
        list.push("News: Researchers confirm exactly 437 reasons to keep baking cookies.");
        list.push(`News: ${baker} reaches 437 cookies. Universe remains stable.`);
        list.push("News: Exactly 437 cookies reported missing. Investigation ongoing.");
        list.push("News: The number 437 has been declared important for unknown reasons.");
        list.push("News: Experts ask why 437 keeps appearing. Nobody knows.");
        list.push("437 cookies baked. Achievement: being oddly specific.");
      }

      if (Game.cookiesEarned >= 10000) {
        list.push("News: The Supreme Court debates whether adding the JRM_EGE mod was a good idea.");
        list.push("News: 'I love cookies,' says celebrity who craves cookies every morning.");
        list.push("News: Some people say that JRM_EGE was a waste of time. Violence escalates.");
        list.push("News: Man says 'it's just a dream'. Everyone thinks he's crazy.");
        list.push(`News: An influencer is trying to find a weakness in ${baker}'s cookies to post a video about it.`);
        list.push("Today is Cookie Day!");
        list.push("The Earth is made of chocolate.");
        list.push("News: Cookies now more popular than vegetables. Nobody surprised.");
        list.push("News: Scientists discover traces of cookies in the atmosphere.");
        list.push("News: International cookie reserves reach record highs.");
        list.push("News: Moon found suspiciously covered in cookies.");
        list.push("News: Researchers confirm cookies may be addictive. Bakers rejoice.");
        list.push(`News: ${baker} refuses to explain where the cookies come from.`);
        list.push("News: Cookie shortage solved by making more cookies.");
        list.push("News: Experts warn cookie economy may be getting out of hand.");
        list.push("News: Local theorist claims the moon is made of cheese. Public remains unconvinced.");
        list.push("News: Local person says they hate cookies. Public reaction unfavorable.");
        list.push("News: Witness's keyboard suffers catastrophic failure. W, R, and most vowels missing.");
        list.push(`News: ${baker} describes news ticker as YouTube. Researchers agree. YouTube disagrees.`);
        list.push(`News: ${baker} reaches 7.3 unsectrigquinquagunsexillion cookies. Scientists refuse to pronounce the number.`);
        list.push("This news ticker text is a part of News Expansion Mod.");
        list.push("News: Chocolate mines caused cookies to be more popular than vegetables. Nobody surprised.");
        list.push(`News: Fruits are being overshadowed by cookies. Person #${rand(10000)} said 'Not good.'`);
        list.push(`News: Every food is now overshadowed by cookies. Cause: ${baker}'s bakery.`);
        list.push("Weird newborn spotted, 'it's really normal', says doctor.");
        list.push(`News: Local mod developer discovers that random numbers and random topics make headlines feel alive. Ticker click rate increases by ${rand(437)}%.`);
        list.push(`News: ${baker} greets the press with "Hello everybody, my name is Welcome," immediately pauses, and asks "...wait what??"`);
      }
      if (Game.cookiesEarned >= 1000000) {
        list.push(`News: Economists confirm ${baker}'s bakery now outproduces several small nations.`);
        list.push(`${rand(100)} stock investors want to invest in ${baker}'s bakery.`);
        list.push(`News: ${baker}'s bakery officially becomes a multi-million cookie enterprise.`);
        list.push(`News: Interviewing ${baker} coming soon.`);
      }
      if (Game.cookiesEarned >= 1000000000) {
        list.push(`News: Economists confirm ${baker}'s bakery is now like a multi-billion dollar company.`);
        list.push(`${rand(100)} stock investors really want to invest in ${baker}'s bakery.`);
        list.push("Keep on going? Well it's too late to go back now.");
        list.push("It would be a waste of time if you wiped your save right now.");
        list.push("It's probably too late to quit now.");
        list.push("You've gotten this far. Why stop?");
        list.push(`News: Upcoming interview with ${baker}: "What inspired you to bake cookies?"`);
      }
      if (Game.cookiesEarned >= 1000000000000) {
        list.push(`News: Scientists now confirm ${baker}'s bakery exceeds every single multi-billion dollar company.`);
        list.push(`News: ${baker}'s bakery has enough cookies to fill ${rand(10)} Olympic swimming pools.`);
        list.push(`News: Don't miss tonight's interview with ${baker}, 'How did you make ${Beautify(Game.cookiesEarned)} cookies?'.`);
        list.push(`News: ${baker}'s bakery has enough cookies to stack to the moon ${rand(50)} times.`);
        list.push(`News: ${baker}'s bakery has enough cookies to stack them. Taller than ${randInt(2, 50)} Eiffel Towers.`)
      }

      // Conditional: Grandmapocalypse
      if (Game.elderWrath >= 1) {
        list.push(`News: Wrinklers spotted near ${baker}'s bakery. Health inspectors unsure how to classify them.`);
        list.push(`News: Wrinklers keep eating the big cookie. ${baker} popped them for good.`);
        list.push(`News: Grandmas keep eating local bakeries' cookies; ${randInt(10, 100)} thousand local bakers annoyed.`);
      }

      // Conditional: Seasons
      if (Game.season === "halloween") {
        list.push("News: Trick-or-treaters disappointed when houses only hand out plain cookies.");
        list.push("News: Ghosts remained unattractive due to cookies being the main treat in Halloween.");
        list.push("News: Cookies have overshadowed candies due to cookie popularity.");
      }
      if (Game.season === "christmas") {
        list.push(`News: The elves file a restraining order after Santa forced them to make ${rand(10)} thousand gifts.`);
        list.push(`News: ${rand(100)} reindeer appear out of thin air. Nobody knows why.`);
        list.push(`News: Santa wants more reindeer. About ${rand(100)} more.`);
        if (Game.cookiesEarned >= 1000000000) {
          list.push(`News: Santa files restraining order after ${baker} leaves ${rand(40)} billion cookies by the chimney.`);
          list.push(`News: Santa expects ${rand(5)} cookies, actually ${rand(10)} billion cookies.`);
          list.push(`News: Local person left ${rand(10)} billion candies instead of cookies. Santa not happy.`);
        }
      }

      window.JRM_EGE_Modules.tickers = list;

      return list
  })
}
