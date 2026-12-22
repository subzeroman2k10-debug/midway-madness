// Runs the page's data-on… attributes. Nothing on the page is executed as code:
// only the functions named in ACTIONS can be called, and only with plain values.
// This lets the site forbid inline scripts completely (see the Content-Security-Policy in index.html).
(() => {
  const ACTIONS = new Set(['adjustStrangePath', 'applyStrangePreset', 'changeSquadSlotHero', 'closeBackupModal', 'closeHeroDossier', 'copyBackupJson', 'cycleGfx', 'downloadBackupJson', 'equipToActiveSquadHero', 'hideItemTooltip', 'importBackupJson', 'loadMetaComp', 'moveItemTooltip', 'onHeroCropErr', 'onHeroPortraitErr', 'onItemIconErr', 'openBackupModal', 'openHeroDossier', 'removeSquadHeroSlot', 'renderAntiquesGrid', 'renderHeroRoster', 'resetAllProgress', 'scrollToEl', 'selectSpotlight', 'setHeroFilter', 'setLanguage', 'showFocusTooltip', 'showItemTooltip', 'startCogliacciDrill', 'stepSpotlight', 'submitDrillAnswer', 'switchModule', 'toggleAntiqueCrafted', 'toggleMidwayMilestone', 'updateSquadPosition']);
  const CALL = /(event\.stopPropagation|\w+)\(((?:'[^']*'|[^()'])*)\)/g;

  function value(raw, el, event) {
    if (raw === 'this') return el;
    if (raw === 'this.value') return el.value;
    if (raw === 'event') return event;
    if (raw[0] === "'") return raw.slice(1, -1);
    return Number(raw);
  }

  // Returns false when the element asked for the event to go no further
  function run(el, type, event) {
    const text = el.getAttribute?.(`data-on${type}`);
    if (!text) return true;
    let goOn = true;
    for (const [, name, args] of text.matchAll(CALL)) {
      if (name === 'event.stopPropagation') goOn = false;
      else if (ACTIONS.has(name)) window[name](...(args.match(/'[^']*'|[^,\s]+/g) || []).map(a => value(a, el, event)));
    }
    return goOn;
  }

  ['click', 'change', 'input', 'mousemove'].forEach(type => document.addEventListener(type, event => {
    const path = event.composedPath();
    if (type === 'click' && path.some(n => n.disabled)) return;
    for (const el of path) if (el.nodeType === 1 && !run(el, type, event)) return;
  }));
  // These do not bubble, so catch them on the way down
  ['error', 'focus', 'blur', 'mouseenter', 'mouseleave'].forEach(type => document.addEventListener(type, event => {
    if (event.target.nodeType === 1) run(event.target, type, event);
  }, true));
})();
