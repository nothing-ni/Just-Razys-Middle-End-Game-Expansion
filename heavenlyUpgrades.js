window.JRM_EGE_Modules = window.JRM_EGE_Modules || {};

window.JRM_EGE_Modules.heavenlyUpgrades = function () {
  const JRM_TREE_POS = {
    frenzyBank:      [-220, -180],
    luckyBank:       [-120, -240],
    frenzyLuckyBank: [-20,  -180],
    bankPreventer:   [-120, -340]
  };

  const MODES = [
    { id: 0, label: 'Off', getMult: () => 0 },
    { id: 1, label: 'Frenzy', getMult: () => (Game.Has('Get lucky') ? 1078 : 539) },
    { id: 2, label: 'Lucky', getMult: () => 6000 },
    { id: 3, label: 'Frenzy + Lucky', getMult: () => 42000 }
  ];

  let bankMode = 0;
  let initialized = false;

  function getRawCps() {
    return Game.cookiesPsRaw || Game.cookiesPs || 0;
  }

  function getFrenzyMult() {
    return Game.Has('Get lucky') ? 1078 : 539;
  }

  function getProtectedFloor() {
    if (!Game.Has('Bank Preventer') || bankMode === 0) return 0;
    return getRawCps() * MODES[bankMode].getMult();
  }

  function makeHeavenly(name, desc, price, icon, pos, parents = []) {
    if (Game.Upgrades[name]) return Game.Upgrades[name];
    const upg = new Game.Upgrade(name, desc, price, icon);
    upg.pool = 'prestige';
    upg.heavenly = true;
    upg.pos = pos;
    upg.parents = parents.map(p => Game.Upgrades[p]).filter(Boolean);
    return upg;
  }

  function ensureStoreToggle() {
    const store = document.getElementById('store');
    if (!store) return;

    let bar = document.getElementById('jrmBankPreventerBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'jrmBankPreventerBar';
      bar.style.cssText = [
        'display:none',
        'background:rgba(0,0,0,0.75)',
        'border-bottom:1px solid #444',
        'padding:4px 8px',
        'font-size:11px',
        'color:#ffd700',
        'cursor:pointer',
        'user-select:none',
        'text-align:center',
        'font-weight:bold'
      ].join(';');

      bar.title = 'Click to cycle Bank Preventer mode (Off / Frenzy / Lucky / Frenzy + Lucky)';
      bar.onclick = () => {
        bankMode = (bankMode + 1) % MODES.length;
        updateStoreToggle();
      };

      store.insertBefore(bar, store.firstChild);
    }
    updateStoreToggle();
  }

  function updateStoreToggle() {
    const bar = document.getElementById('jrmBankPreventerBar');
    if (!bar) return;

    if (!Game.Has('Bank Preventer')) {
      bar.style.display = 'none';
      return;
    }

    bar.style.display = 'block';
    const current = MODES[bankMode];
    if (bankMode === 0) {
      bar.style.color = '#aaa';
      bar.textContent = 'Bank Guard: OFF';
    } else {
      bar.style.color = '#ffd700';
      bar.textContent = `Bank Guard: ${current.label} (${Beautify(getProtectedFloor())})`;
    }
  }

  function wouldBreachFloor(cost) {
    const floor = getProtectedFloor();
    return floor > 0 && (Game.cookies - cost) < floor;
  }

  function hookBuyMethods() {
    if (!Game.Object.prototype._jrmBankHooked) {
      Game.Object.prototype._jrmBankHooked = true;
      const origObjectBuy = Game.Object.prototype.buy;
      Game.Object.prototype.buy = function (amount) {
        const buyAmt = amount || (Game.buyMode === 1 ? Game.buyBulk : 1);
        const price = this.getSumPrice ? this.getSumPrice(buyAmt) : this.price;
        if (Game.buyMode === 1 && wouldBreachFloor(price)) {
          Game.Notify('Bank Preventer', `Blocked! Keeps at least <b>${Beautify(getProtectedFloor())}</b> cookies.`, [16, 5], 1.5);
          return 0;
        }
        return origObjectBuy.apply(this, arguments);
      };
    }

    if (!Game.Upgrade.prototype._jrmBankHooked) {
      Game.Upgrade.prototype._jrmBankHooked = true;
      const origUpgradeBuy = Game.Upgrade.prototype.buy;
      Game.Upgrade.prototype.buy = function (bypass) {
        const price = this.getPrice ? this.getPrice() : this.basePrice;
        if (!bypass && this.pool !== 'prestige' && wouldBreachFloor(price)) {
          Game.Notify('Bank Preventer', `Blocked! Keeps at least <b>${Beautify(getProtectedFloor())}</b> cookies.`, [16, 5], 1.5);
          return 0;
        }
        return origUpgradeBuy.apply(this, arguments);
      };
    }
  }

  function init() {
    if (initialized) return;
    initialized = true;

    makeHeavenly(
      'Frenzy Bank',
      'Calculates 1 full Frenzy worth of production (<b>539×</b> raw CpS, or <b>1,078×</b> with <i>Get lucky</i>).',
      15,
      [10, 14],
      JRM_TREE_POS.frenzyBank,
      ['Legacy']
    );

    makeHeavenly(
      'Lucky Bank',
      'Calculates the <b>6,000× raw CpS</b> reserve needed for max Lucky! payouts.',
      25,
      [27, 6],
      JRM_TREE_POS.luckyBank,
      ['Legacy']
    );

    makeHeavenly(
      'Frenzy + Lucky Bank',
      'Calculates the <b>42,000× raw CpS</b> reserve needed for max Frenzy + Lucky! payouts.',
      75,
      [23, 6],
      JRM_TREE_POS.frenzyLuckyBank,
      ['Legacy']
    );

    makeHeavenly(
      'Bank Preventer',
      'Unlocks a store header switch that prevents spending cookies below your chosen Frenzy, Lucky, or Frenzy + Lucky bank floor.',
      150,
      [16, 5],
      JRM_TREE_POS.bankPreventer,
      ['Frenzy Bank', 'Lucky Bank', 'Frenzy + Lucky Bank']
    );

    if (typeof Game.BuildAscensionTree === 'function') {
      Game.BuildAscensionTree();
    }

    hookBuyMethods();

    Game.registerHook('logic', () => {
      if (Game.T % 15 === 0) {
        ensureStoreToggle();
        const raw = getRawCps();
        const frenzyMult = getFrenzyMult();

        if (Game.Upgrades['Frenzy Bank']) {
          Game.Upgrades['Frenzy Bank'].ddesc = `Calculates 1 full Frenzy worth of production (<b>${Beautify(frenzyMult)}× raw CpS</b>).<br>Current target: <b>${Beautify(raw * frenzyMult)}</b> cookies.`;
        }
        if (Game.Upgrades['Lucky Bank']) {
          Game.Upgrades['Lucky Bank'].ddesc = `Calculates the <b>6,000× raw CpS</b> reserve for Lucky!.<br>Current target: <b>${Beautify(raw * 6000)}</b> cookies.`;
        }
        if (Game.Upgrades['Frenzy + Lucky Bank']) {
          Game.Upgrades['Frenzy + Lucky Bank'].ddesc = `Calculates the <b>42,000× raw CpS</b> reserve for Frenzy + Lucky!.<br>Current target: <b>${Beautify(raw * 42000)}</b> cookies.`;
        }
      }
    });
  }

  return {
    init,
    save: () => ({ bankMode }),
    load: (data) => {
      if (data && typeof data.bankMode === 'number') {
        bankMode = data.bankMode >= 0 && data.bankMode < MODES.length ? data.bankMode : 0;
        updateStoreToggle();
      }
    }
  };
};
