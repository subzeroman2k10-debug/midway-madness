'use strict';
// =========================================================================
// 1. BILINGUAL I18N DICTIONARY (EN / VI, GAME NAMES ALWAYS IN ENGLISH)
// =========================================================================
const I18N = {
  en: {
    fanNote: 'Unofficial fan project. Not affiliated with Valve. Dota 2 and its hero art belong to Valve.',
    gfxLabel: 'Graphics',
    gfxUltra: 'Ultra',
    gfxBalanced: 'Balanced',
    gfxOff: 'Off',
    prevHero: 'Previous hero',
    nextHero: 'Next hero',
    statWin: 'win rate (average {a}%)',
    statAntiques: 'Antiques to craft',
    stageAntiquesTitle: 'Antique Vault',
    stageAntiquesLeft: 'Craft {n} more to complete the achievement.',
    stageAntiquesDone: 'Achievement goal reached.',
    stageAntiquesBtn: 'Open the checklist',
    stageSquadBtn: 'Edit squad and items',
    stageCogsBtn: 'Plan your Cogs',
    stageBossSub: 'The final boss of the Midway. He cannot be stunned.',
    statArmor: 'armor',
    statMagic: 'magic resistance',
    stageDrillBtn: 'Train your reactions',
    stageTiersBtn: 'Ascension tiers',
    backupBtn: 'JSON Backup',
    resetBtn: 'Reset',
    resetConfirm: 'Tap again to erase',
    backupTitle: 'Progress Backup & JSON Sync',
    backupDesc: 'Your Antique checklist, achievements, Strange Exchange tree and 4-hero squad loadouts save automatically in this browser. Copy or download this JSON to move them to another browser or device.',
    copyJsonBtn: 'Copy JSON',
    downloadJsonBtn: 'Download .json',
    importJsonBtn: 'Restore from Text',
    closeLabel: 'Close',
    tabHeroes: 'Heroes',
    tabAntiques: 'Antiques',
    tabPlanner: 'Squad & Cogs',
    tabBosses: 'Bosses',
    heroRosterTitle: 'The Midway of Madness: 31-Hero Roster & Meta Tiers',
    heroRosterSub: 'All 9 Free Starters (including Bex & Bogg) and all 22 heroes that unlock for 100 Cogs each. Click a hero for skills, Souvenirs, a late-game build and the exact hero-locked Antique pool.',
    heroSearchPh: 'Search hero, role, or Antique...',
    filterAll: 'All',
    filterStarter: 'Free Starters',
    filterTier: '{t}-Tier',
    noHeroes: 'No hero matches this search and filter.',
    noAntiques: 'No Antique matches this search.',
    dataNote: 'Tiers, win rates and builds: community run data from dotacounterpick.com, 21 Dec 2026. They shift with every patch.',
    starter: 'Starter',
    freeStarter: 'Free Starter',
    antiquesCount: '{n} Antiques',
    openDossier: 'Open Dossier →',
    notesTitle: 'Midway of Madness Tactical Notes:',
    souvenirTitle: 'Souvenirs to Look For:',
    souvenirStart: 'Start:',
    souvenirLater: 'Later:',
    skillOrderTitle: 'Skill Order:',
    keySkillsTitle: 'Key Abilities:',
    poolTitle: "{h}'s Hero-Locked Antique Pool ({n}):",
    buildTitle: 'Late-Game Build by Win Rate:',
    winRate: '{w}% wins',
    winRateAvg: '{w}% win rate (average {a}%)',
    ach21Title: 'Zero-Cog 22-Antique Achievement Route',
    ach21Sub: 'The achievement needs any 22 of the 26 Antiques. These 3 Free Starters cover 22 without a single Cog spent on hero unlocks. Progress carries over between runs.',
    routeSpare: 'Spares if one fails: Apex (any hero), Arcanist\'s Armor (Crystal Maiden or Legion Commander), Vermillion Robe (Legion Commander).',
    craftedBadge: '{n} / 26 crafted (goal 22)',
    craftedBadgeDone: '✓ {n} / 26 crafted',
    midwayMilestonesTitle: 'Midway of Madness Achievements & Rewards',
    midwayMilestonesSub: 'All 28 achievements. Click one to check it off:',
    antiqueMatrixTitle: '26-Antique Hero-Locked Crafting Matrix (Click to Check Off)',
    antiqueMatrixSub: 'Search by Antique or hero name for the gold cost, Augment slots and which heroes can craft it. All 26 count toward the achievement.',
    antiqueSearchPh: 'Filter by Antique or hero...',
    augSlots: '{n} Augment Slots',
    craftedMark: '✓ Crafted',
    heroPool: 'Hero-Locked Pool ({n}):',
    everyHero: 'Every hero',
    squadTitle: '4-Hero Squad Draft & 6-Slot Endgame Loadout Builder',
    squadSub: 'Build your 4-player co-op squad, check role coverage, and set each hero\'s 6-slot build.',
    presetMeta: '✦ 56% Win Rate Meta Squad',
    presetFree: 'Zero-Cog Squad (53%)',
    squadDiagnosticTitle: 'Squad Synergy Diagnostic',
    rolesCovered: '{n} / 4 roles',
    roleBoss: 'Boss DPS',
    roleWave: 'Waveclear',
    roleTank: 'Tank / Aura',
    roleSupp: 'Support',
    tipFull: 'All four roles are covered: boss damage, waveclear, a frontline and support.',
    tipMissing: 'Missing: {r}. Consider swapping one hero to cover it.',
    swapped: 'That hero was already in the squad, so the two slots were swapped.',
    editingLoadoutLabel: 'Editing 6-Slot Loadout for:',
    clickEquipHint: 'Click to equip into an open slot. Antiques shown are the ones this hero can craft. Click an equipped slot to remove it.',
    slotLabel: 'Slot {n}',
    slotsFull: 'All 6 slots are full. Click an equipped item to remove it.',
    cogsTitle: 'Strange Exchange: 8-Path Upgrade Tree & Cog Calculator',
    cogsFormulaDesc: 'Each upgrade point costs 20 + 2p Cogs, where p is the number of points already bought. Nodes unlock in order and cost 1 to 6 points each. The full tree is 64 nodes and 146 points.',
    totalPtsLabel: 'Total Points',
    totalCogsCostLabel: 'Total Cogs Spent',
    nextPtCostLabel: 'Next Point (20 + 2p)',
    maxed: 'MAXED',
    presetsLabel: 'Presets:',
    presetCarry: '⚔ Physical Carry (40 Pts)',
    presetCaster: '🔮 Spell Caster (40 Pts)',
    presetTank: '🛡 Tank / Support (40 Pts)',
    presetEarly: '🌱 Early 10-Pt Rush',
    presetMax: '👑 Max 146 Pts',
    presetClear: 'Reset (0)',
    nodesCount: '{a} / {b} nodes',
    ptsCount: '{a} / {b} Pts',
    nextNode: 'Next: {p} pts, {c} Cogs',
    pathMaxed: 'Path complete',
    addNode: 'Unlock next node',
    removeNode: 'Remove last node',
    ascensionTitle: 'Ascension Tiers: Clown → Joker → Jester → Harlequin → Puppet King → Insanity',
    ascensionSub: 'Up to Puppet King, each tier adds +9% enemy HP and +6% enemy damage. Insanity then grows endlessly by about +3% HP and +2% damage per level. Extra lives get pricier and less unearned gold rolls over.',
    thTier: 'Tier',
    thScaling: 'Enemy Scaling',
    thLifeCost: 'Extra Life',
    thGoldRoll: 'Gold Rollover',
    thCogs: 'Cog Bonus',
    thRules: 'What Changes',
    aghanimTitle: 'Secret Boss: Aghanim, the Apex Mage',
    aghanimBadge: 'INSANITY ONLY',
    aghanimSub: 'Three steps on Insanity (Tier 6+) open the portal to Aghanim:',
    aghStep1Title: 'Step 1: Find Rubick After Round 1',
    aghStep1Desc: 'He only appears on Insanity, in about 1 run in 4. If he is not there after the first round, restart. Buy his Tome of Aghanim for 500 gold; one player is enough. Do not buy the 250-gold Scroll, it cannot open the portal.',
    aghStep2Title: 'Step 2: Keep the Tome of Aghanim UNUSED',
    aghStep2Desc: 'Never consume it. Rubick returns in the last safe room before Cogliacci. Hand him the unused Tome there.',
    aghStep3Title: 'Step 3: Stand on the Four Pressure Plates',
    aghStep3Desc: 'Four 2×2 plates light up around Rubick. Every living teammate must stand on them together for about 6 seconds. Guides disagree on whether this skips Cogliacci, so keep your cooldowns ready.',
    aghStep4Title: 'Plan B: Aghanim\'s Scepter',
    aghStep4Desc: 'No Tome left? Rubick also accepts a full Aghanim\'s Scepter (4,200 gold). He takes its power and leaves you a Shattered Scepter.',
    cogliacciTitle: 'Cogliacci Reaction Drill',
    cogliacciSub: 'From Harlequin up, Cogliacci returns for a second form, the Encore. Read the telegraph and pick the right answer within 4 seconds.',
    drillStats: 'Streak: {s} | Best: {b}',
    drillReadyTitle: 'Cogliacci Encore Reflex Simulator',
    drillReadyDesc: 'Press Start to face random telegraphs and measure your reaction in milliseconds!',
    startDrillBtn: 'Start Cogliacci Reaction Drill',
    nextDrillBtn: 'Next Cogliacci Telegraph →',
    drillWin: '✓ COUNTERED IN {ms}ms!',
    drillLose: '✕ HIT BY COGLIACCI!',
    drillTimeout: '✕ TOO SLOW!',
    drillAnswer: 'Right answer: {a}',
    ansDodge: '🏃 Sidestep / Cross the Gap',
    ansLight: '🔦 Move Into the Spotlight',
    ansBox: '📦 Break the Rescue Box',
    ansRange: '↔ Back Off to Mid Range',
    abilitiesTitle: 'Cogliacci Ability Reference',
    abilitiesSub: 'Damage runs from Tier 1 to Tier 6. Base stats: 150,000 HP, 65 armor, 35% magic resistance, and he cannot be stunned.',
    copied: 'Copied JSON backup to clipboard!',
    copyFailed: 'Could not copy. The text is selected, press Ctrl+C.',
    restored: 'Progress restored from JSON!',
    invalidJson: 'That is not a valid backup. Nothing was changed.',
    resetDone: 'Reset to default state!',
    saveFailed: 'This browser is blocking storage, so progress will not be saved.'
  },
  vi: {
    fanNote: 'Dự án phi chính thức của fan, không liên kết với Valve. Dota 2 và hình ảnh tướng thuộc về Valve.',
    gfxLabel: 'Đồ họa',
    gfxUltra: 'Cao nhất',
    gfxBalanced: 'Cân bằng',
    gfxOff: 'Tắt',
    prevHero: 'Tướng trước',
    nextHero: 'Tướng tiếp theo',
    statWin: 'tỉ lệ thắng (trung bình {a}%)',
    statAntiques: 'Antique chế được',
    stageAntiquesTitle: 'Kho Antique',
    stageAntiquesLeft: 'Chế thêm {n} Antique nữa để hoàn thành thành tựu.',
    stageAntiquesDone: 'Đã đạt mục tiêu thành tựu.',
    stageAntiquesBtn: 'Mở danh sách',
    stageSquadBtn: 'Chỉnh đội hình và trang bị',
    stageCogsBtn: 'Tính Cogs',
    stageBossSub: 'Boss cuối của Midway. Không thể bị choáng.',
    statArmor: 'giáp',
    statMagic: 'kháng phép',
    stageDrillBtn: 'Luyện phản xạ',
    stageTiersBtn: 'Các bậc Ascension',
    backupBtn: 'Sao Lưu JSON',
    resetBtn: 'Đặt Lại',
    resetConfirm: 'Nhấn lần nữa để xóa',
    backupTitle: 'Sao Lưu & Đồng Bộ Tiến Trình JSON',
    backupDesc: 'Danh sách Antique, thành tựu, cây Strange Exchange và đội hình 4 tướng tự động lưu trong trình duyệt này. Sao chép hoặc tải JSON để chuyển sang trình duyệt hay thiết bị khác.',
    copyJsonBtn: 'Sao Chép JSON',
    downloadJsonBtn: 'Tải .json',
    importJsonBtn: 'Khôi Phục Từ Văn Bản',
    closeLabel: 'Đóng',
    tabHeroes: 'Tướng',
    tabAntiques: 'Antique',
    tabPlanner: 'Đội & Cogs',
    tabBosses: 'Boss',
    heroRosterTitle: 'The Midway of Madness: Danh Sách & Xếp Hạng 31 Tướng',
    heroRosterSub: 'Gồm 9 tướng miễn phí ban đầu (có Bex & Bogg) và 22 tướng mở khóa với giá 100 Cogs mỗi tướng. Nhấn vào thẻ tướng để xem kỹ năng, Souvenir, bộ trang bị cuối trận và danh sách Antique chế được.',
    heroSearchPh: 'Tìm tướng, vai trò hoặc Antique...',
    filterAll: 'Tất Cả',
    filterStarter: 'Miễn Phí',
    filterTier: '{t}-Tier',
    noHeroes: 'Không có tướng nào khớp với tìm kiếm và bộ lọc này.',
    noAntiques: 'Không có Antique nào khớp với tìm kiếm này.',
    dataNote: 'Xếp hạng, tỷ lệ thắng và trang bị: dữ liệu cộng đồng từ dotacounterpick.com, 21/12/2026. Số liệu thay đổi theo từng bản cập nhật.',
    starter: 'Miễn Phí',
    freeStarter: 'Miễn Phí',
    antiquesCount: '{n} Antique',
    openDossier: 'Xem Hồ Sơ →',
    notesTitle: 'Phân Tích Chiến Thuật Midway of Madness:',
    souvenirTitle: 'Souvenir Nên Lấy:',
    souvenirStart: 'Đầu trận:',
    souvenirLater: 'Về sau:',
    skillOrderTitle: 'Thứ Tự Nâng Kỹ Năng:',
    keySkillsTitle: 'Kỹ Năng Chủ Chốt:',
    poolTitle: 'Antique {h} Có Thể Chế ({n}):',
    buildTitle: 'Bộ Trang Bị Cuối Trận Theo Tỷ Lệ Thắng:',
    winRate: 'Thắng {w}%',
    winRateAvg: 'Thắng {w}% (trung bình {a}%)',
    ach21Title: 'Lộ Trình Thành Tựu 22 Antique Không Tốn Cog',
    ach21Sub: 'Thành tựu cần 22 trong số 26 Antique bất kỳ. 3 tướng miễn phí này chế đủ 22 món mà không tốn Cog nào để mở tướng. Tiến trình được giữ giữa các lượt chơi.',
    routeSpare: 'Dự phòng nếu thiếu món nào: Apex (mọi tướng), Arcanist\'s Armor (Crystal Maiden hoặc Legion Commander), Vermillion Robe (Legion Commander).',
    craftedBadge: 'Đã chế {n} / 26 (cần 22)',
    craftedBadgeDone: '✓ Đã chế {n} / 26',
    midwayMilestonesTitle: 'Thành Tựu & Phần Thưởng Midway of Madness',
    midwayMilestonesSub: 'Toàn bộ 28 thành tựu. Nhấn để đánh dấu hoàn thành:',
    antiqueMatrixTitle: 'Ma Trận Chế Tạo 26 Antique Theo Tướng (Nhấn Để Đánh Dấu)',
    antiqueMatrixSub: 'Tìm theo tên Antique hoặc tướng để xem giá vàng, số ô Augment và tướng nào chế được. Cả 26 món đều tính vào thành tựu.',
    antiqueSearchPh: 'Lọc theo Antique hoặc tướng...',
    augSlots: '{n} ô Augment',
    craftedMark: '✓ Đã chế',
    heroPool: 'Tướng chế được ({n}):',
    everyHero: 'Mọi tướng',
    squadTitle: 'Xây Dựng Đội Hình 4 Tướng & Bộ 6 Trang Bị Cuối Trận',
    squadSub: 'Lên đội hình co-op 4 người, kiểm tra độ cân bằng vai trò và tùy chỉnh 6 ô trang bị cho từng tướng.',
    presetMeta: '✦ Đội Hình Meta Thắng 56%',
    presetFree: 'Đội Hình Không Tốn Cog (53%)',
    squadDiagnosticTitle: 'Đánh Giá Đội Hình',
    rolesCovered: '{n} / 4 vai trò',
    roleBoss: 'Sát Thương Boss',
    roleWave: 'Dọn Quái',
    roleTank: 'Chống Chịu',
    roleSupp: 'Hỗ Trợ',
    tipFull: 'Đủ cả bốn vai trò: sát thương Boss, dọn quái, tuyến đầu và hỗ trợ.',
    tipMissing: 'Còn thiếu: {r}. Nên đổi một tướng để bù vai trò này.',
    swapped: 'Tướng này đã có trong đội nên hai vị trí được đổi chỗ cho nhau.',
    editingLoadoutLabel: 'Đang chỉnh bộ 6 trang bị cho:',
    clickEquipHint: 'Nhấn để lắp vào ô trống. Chỉ hiện những Antique tướng này chế được. Nhấn vào ô đã lắp để tháo.',
    slotLabel: 'Ô {n}',
    slotsFull: 'Đã đầy 6 ô trang bị. Nhấn vào món đã lắp để tháo.',
    cogsTitle: 'Strange Exchange: Cây Nâng Cấp 8 Nhánh & Máy Tính Cogs',
    cogsFormulaDesc: 'Mỗi điểm nâng cấp tốn 20 + 2p Cogs, với p là số điểm đã mua. Các nút mở theo thứ tự, mỗi nút tốn 1 đến 6 điểm. Toàn bộ cây gồm 64 nút và 146 điểm.',
    totalPtsLabel: 'Tổng Điểm',
    totalCogsCostLabel: 'Tổng Cogs Đã Tiêu',
    nextPtCostLabel: 'Điểm Tiếp Theo (20 + 2p)',
    maxed: 'TỐI ĐA',
    presetsLabel: 'Cấu Hình Mẫu:',
    presetCarry: '⚔ Chủ Lực Vật Lý (40 điểm)',
    presetCaster: '🔮 Pháp Sư (40 điểm)',
    presetTank: '🛡 Chống Chịu / Hỗ Trợ (40 điểm)',
    presetEarly: '🌱 10 Điểm Đầu Tiên',
    presetMax: '👑 Tối Đa 146 Điểm',
    presetClear: 'Đặt Lại (0)',
    nodesCount: '{a} / {b} nút',
    ptsCount: '{a} / {b} điểm',
    nextNode: 'Kế tiếp: {p} điểm, {c} Cogs',
    pathMaxed: 'Đã hoàn thành nhánh',
    addNode: 'Mở nút kế tiếp',
    removeNode: 'Bỏ nút cuối',
    ascensionTitle: 'Các Bậc Độ Khó: Clown → Joker → Jester → Harlequin → Puppet King → Insanity',
    ascensionSub: 'Đến Puppet King, mỗi bậc tăng 9% máu và 6% sát thương của quái. Sau đó Insanity tăng vô hạn, khoảng 3% máu và 2% sát thương mỗi cấp. Mạng mua thêm đắt dần và vàng chưa kiếm được giữ lại ít hơn.',
    thTier: 'Bậc',
    thScaling: 'Chỉ Số Quái',
    thLifeCost: 'Mua Thêm Mạng',
    thGoldRoll: 'Vàng Giữ Lại',
    thCogs: 'Thưởng Cogs',
    thRules: 'Thay Đổi',
    aghanimTitle: 'Boss Bí Mật: Aghanim, the Apex Mage',
    aghanimBadge: 'CHỈ CÓ Ở INSANITY',
    aghanimSub: 'Ba bước ở độ khó Insanity (bậc 6+) để mở cổng đến Aghanim:',
    aghStep1Title: 'Bước 1: Tìm Rubick Sau Vòng 1',
    aghStep1Desc: 'Rubick chỉ xuất hiện ở Insanity, khoảng 1 trong 4 lượt chơi. Nếu sau vòng đầu không thấy, hãy chơi lại từ đầu. Mua Tome of Aghanim giá 500 vàng, một người mua là đủ. Đừng mua Scroll 250 vàng vì không mở được cổng.',
    aghStep2Title: 'Bước 2: Giữ Tome of Aghanim, KHÔNG SỬ DỤNG',
    aghStep2Desc: 'Tuyệt đối không dùng sách. Rubick quay lại ở phòng an toàn cuối cùng trước Cogliacci. Đưa cho Rubick cuốn Tome còn nguyên.',
    aghStep3Title: 'Bước 3: Đứng Lên Bốn Ô Áp Lực',
    aghStep3Desc: 'Bốn ô 2×2 sáng lên quanh Rubick. Mọi đồng đội còn sống phải cùng đứng lên khoảng 6 giây. Các hướng dẫn chưa thống nhất việc này có bỏ qua Cogliacci hay không, nên hãy giữ sẵn hồi chiêu.',
    aghStep4Title: 'Phương Án B: Aghanim\'s Scepter',
    aghStep4Desc: 'Không còn Tome? Rubick cũng nhận một Aghanim\'s Scepter hoàn chỉnh (4.200 vàng). Sau khi lấy sức mạnh, Rubick trả lại bạn Shattered Scepter.',
    cogliacciTitle: 'Luyện Phản Xạ Cogliacci',
    cogliacciSub: 'Từ Harlequin trở lên, Cogliacci trở lại với dạng thứ hai gọi là Encore. Đọc cảnh báo và chọn đúng cách xử lý trong 4 giây.',
    drillStats: 'Chuỗi: {s} | Tốt nhất: {b}',
    drillReadyTitle: 'Mô Phỏng Phản Xạ Cogliacci Encore',
    drillReadyDesc: 'Nhấn Bắt Đầu để đối mặt các đòn cảnh báo ngẫu nhiên và đo tốc độ phản xạ theo mili-giây!',
    startDrillBtn: 'Bắt Đầu Luyện Phản Xạ Cogliacci',
    nextDrillBtn: 'Đòn Kế Tiếp →',
    drillWin: '✓ XỬ LÝ ĐÚNG TRONG {ms}ms!',
    drillLose: '✕ TRÚNG CHIÊU COGLIACCI!',
    drillTimeout: '✕ QUÁ CHẬM!',
    drillAnswer: 'Đáp án đúng: {a}',
    ansDodge: '🏃 Né Ngang / Lách Qua Khe',
    ansLight: '🔦 Chạy Vào Vùng Sáng',
    ansBox: '📦 Phá Rescue Box',
    ansRange: '↔ Lùi Ra Tầm Trung',
    abilitiesTitle: 'Bảng Kỹ Năng Của Cogliacci',
    abilitiesSub: 'Sát thương tính từ bậc 1 đến bậc 6. Chỉ số gốc: 150.000 máu, 65 giáp, 35% kháng phép và không thể bị choáng.',
    copied: 'Đã sao chép JSON vào bộ nhớ tạm!',
    copyFailed: 'Không sao chép được. Văn bản đã được chọn, hãy nhấn Ctrl+C.',
    restored: 'Khôi phục dữ liệu thành công!',
    invalidJson: 'Đây không phải bản sao lưu hợp lệ. Dữ liệu vẫn giữ nguyên.',
    resetDone: 'Đã đặt lại về mặc định!',
    saveFailed: 'Trình duyệt đang chặn lưu trữ nên tiến trình sẽ không được lưu.'
  }
};

// Translate a key for the current language and fill in {placeholders}.
function t(key, vars) {
  const dict = I18N[appState.lang] || I18N.en;
  const text = dict[key] || I18N.en[key] || key;
  return vars ? text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
}

// Pick the English or Vietnamese value of a dataset entry.
function loc(entry) {
  return appState.lang === 'vi' ? entry.vi : entry.en;
}

// Escape text before it goes into an HTML string.
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// =========================================================================
// 2. OFFICIAL VALVE STEAM CDN URL BUILDERS & FALLBACK HANDLERS
// =========================================================================
const CDN_PRIMARY = 'img';
const CDN_MIRROR = 'img';

function heroPortrait(h) {
  return `${CDN_PRIMARY}/heroes/${h.img || h.slug}.webp`;
}

function heroIcon(h) {
  return `${CDN_PRIMARY}/heroes/icons/${h.img || h.slug}.webp`;
}

// Some items use a different file name on the CDN than their display name suggests.
function itemIcon(id) {
  const antique = ANTIQUE_BY_ID[id];
  return `${CDN_PRIMARY}/items/${antique ? antique.img : (ITEM_IMG[id] || id)}.webp`;
}

// First failure: retry on the mirror CDN. Returns false once both have failed.
function retryOnMirror(img) {
  if (img.dataset.triedMirror) return false;
  img.dataset.triedMirror = '1';
  img.src = img.src.replace(CDN_PRIMARY, CDN_MIRROR);
  return true;
}

// The fallbacks replace only the broken image, never the badges or names around it.
function onHeroPortraitErr(img) {
  if (retryOnMirror(img)) return;
  const badge = document.createElement('div');
  badge.className = 'w-full h-full flex items-center justify-center bg-gradient-to-br from-[#2a1525] to-[#110d1a] font-display font-extrabold text-2xl text-[#f5d061]/70';
  badge.textContent = img.alt.split(/[\s&]+/).map(w => w[0]).join('').slice(0, 3);
  badge.title = img.alt;
  img.replaceWith(badge);
}

function onHeroMiniErr(img) {
  if (!retryOnMirror(img)) img.remove();
}

function onItemIconErr(img) {
  if (retryOnMirror(img)) return;
  if (!img.alt) { img.remove(); return; }
  const badge = document.createElement('div');
  badge.className = 'w-full h-full flex items-center justify-center bg-[#181326] text-[9px] font-bold text-[#f5d061] text-center px-0.5 leading-[1.1] break-words overflow-hidden';
  badge.textContent = img.alt;
  img.replaceWith(badge);
}

// =========================================================================
// 3. DATASETS: 31 HEROES, 26 ANTIQUES, ACHIEVEMENTS, STRANGE PATHS & BOSSES
// =========================================================================
// Hero tiers, win rates, builds and Souvenirs: dotacounterpick.com, 21 Dec 2026.
// `avg` is the overall win rate over the same period as the hero's own number.
// Each hero's Antique pool is derived from ANTIQUES_DATA below, so the two never disagree.
const HEROES_31 = [
  { slug: "legion_commander", name: "Legion Commander", tier: "S", starter: true, winRate: 48.2, avg: 42, roles: ["Tank / Aura","Boss Killer"], souvenirs: ["Stonehall Gauntlet","Commander's Warhorn"], laterSouvenirs: ["Snowball from Cobalt","Flightless Tachi"], skills: ["Overwhelming Odds","Moment of Courage","Press The Attack"], skillOrder: true, items: ["spell_prism","arcanist_armor","octarine_core","apex","vindicators_axe","watchers_gaze"], tipEn: "The strongest hero in the mode and free from the start. Commander's Warhorn lets you learn her ultimate at level 1 and summons troopers that cannot die. Skip Rigwarl's Backplate: she wins less with it.", tipVi: "Tướng mạnh nhất chế độ này và miễn phí ngay từ đầu. Commander's Warhorn cho học chiêu cuối từ cấp 1 và gọi lính không thể chết. Bỏ qua Rigwarl's Backplate vì tỷ lệ thắng thấp hơn khi cầm." },
  { slug: "kunkka", name: "Kunkka", tier: "B", starter: true, winRate: 42.9, avg: 42, roles: ["Waveclear","Tank / Aura"], souvenirs: ["Captain's Wheel","Slom Whistle"], laterSouvenirs: ["Grand Magus Staff"], skills: ["Torrent","Tidebringer"], skillOrder: true, items: ["timeless_relic","spell_prism","wind_waker","vermillion_robe","penta_edged_sword","slippers_of_the_abyss"], tipEn: "Max Torrent first: it wins more than Tidebringer first. Captain's Wheel lets you learn Ghostship at level 1 and adds Torrents where it crashes. Tiny Boat sends a small Ghostship with every Torrent.", tipVi: "Nâng tối đa Torrent trước vì tỷ lệ thắng cao hơn nâng Tidebringer trước. Captain's Wheel cho học Ghostship từ cấp 1 và tạo thêm Torrent tại điểm va chạm. Tiny Boat gửi kèm một Ghostship nhỏ theo mỗi Torrent." },
  { slug: "hoodwink", name: "Hoodwink", tier: "B", starter: true, winRate: 44.2, avg: 42, roles: ["Waveclear","Boss Killer"], souvenirs: ["Seed Repeater","Side Gunner"], laterSouvenirs: ["Yurnero's Katana"], skills: ["Scurry","Acorn Shot","Bushwhack"], skillOrder: true, items: ["ballista","swift_blink","telescope","moon_shard","apex","treads_of_ermacor"], tipEn: "Max Scurry first, with Acorn Shot first almost as good. Conifer Caltrops plants trees that fire Acorn Shots while you run. Squirrel Scope unlocks Sharpshooter at level 1. Part of the free 22-Antique route.", tipVi: "Nâng tối đa Scurry trước, nâng Acorn Shot trước cũng gần như ngang bằng. Conifer Caltrops trồng cây bắn Acorn Shot khi bạn chạy. Squirrel Scope mở Sharpshooter từ cấp 1. Thuộc lộ trình 22 Antique miễn phí." },
  { slug: "crystal_maiden", name: "Crystal Maiden", tier: "C", starter: true, winRate: 40.7, avg: 42, roles: ["Waveclear","Support / Control"], souvenirs: ["Miniature Igloo","Fundamental Threads"], laterSouvenirs: ["Gorgon's Gem"], skills: ["Crystal Nova","Frostbite","Freezing Field"], skillOrder: false, items: ["arcanist_armor","devils_will","spell_prism","trickster_cloak","timeless_relic","wand_of_the_brine"], tipEn: "Below average win rate, but she covers 8 Antiques on the free 22-Antique route. Frosty Locket makes Crystal Nova global and shields allies inside it. Arctic Coat lets you cast and steer Freezing Field from level 1.", tipVi: "Tỷ lệ thắng dưới trung bình nhưng đảm nhận 8 Antique trong lộ trình 22 Antique miễn phí. Frosty Locket khiến Crystal Nova có tầm toàn bản đồ và tạo khiên cho đồng đội trong vùng. Arctic Coat cho dùng và điều khiển Freezing Field từ cấp 1." },
  { slug: "gyrocopter", name: "Gyrocopter", tier: "B", starter: true, winRate: 43.4, avg: 42, roles: ["Waveclear","Boss Killer"], souvenirs: ["Slyrak's Heart","Jaw of the Vile"], laterSouvenirs: ["Flightless Tachi"], skills: ["Flak Cannon","Rocket Barrage"], skillOrder: true, items: ["watchers_gaze","spell_prism","vindicators_axe","ballista","swift_blink","starforge"], tipEn: "Max Flak Cannon first, even when you hold Rocket Rig. Napalm Array leaves fire trails from Flak Cannon shots. Wingman's Badge unlocks Call Down at level 1. Appears in both of the best-performing four-hero squads.", tipVi: "Nâng tối đa Flak Cannon trước, kể cả khi có Rocket Rig. Napalm Array để lại vệt lửa từ đạn Flak Cannon. Wingman's Badge mở Call Down từ cấp 1. Có mặt trong cả hai đội hình 4 tướng thắng nhiều nhất." },
  { slug: "shredder", name: "Timbersaw", tier: "A", starter: true, winRate: 44.9, avg: 42, roles: ["Waveclear","Tank / Aura"], souvenirs: ["Keen Beacon","Gorgon's Gem"], laterSouvenirs: ["Stormcrafter's Armor"], skills: ["Timber Chain"], skillOrder: true, items: ["arcanist_armor","timeless_relic","trickster_cloak","force_boots","spell_prism","apex"], tipEn: "Max Timber Chain first. Lifeline Chain gives allies a barrier and full Reactive Armor. Warped Saw unlocks Chakram at level 1 plus a second, curving one. Take Voodoo Staff if you see it.", tipVi: "Nâng tối đa Timber Chain trước. Lifeline Chain cho đồng đội lớp chắn và đầy điểm cộng dồn Reactive Armor. Warped Saw mở Chakram từ cấp 1 kèm một Chakram thứ hai bay vòng. Thấy Voodoo Staff thì nên lấy." },
  { slug: "lina", name: "Lina", tier: "C", starter: true, winRate: 41.9, avg: 42, roles: ["Waveclear","Boss Killer"], souvenirs: ["Splintered Bolt","Keen Beacon"], laterSouvenirs: ["Gorgon's Gem"], skills: ["Dragon Slave"], skillOrder: true, items: ["ballista","khanda","vindicators_axe","black_king_bar","bloodstone","devastator"], tipEn: "Max Dragon Slave first. Splintered Bolt unlocks Laguna Blade at level 1 and adds bolts at the healthiest enemies. Dragon Wings lets you ride Dragon Slave while invulnerable. Much stronger at high ranks.", tipVi: "Nâng tối đa Dragon Slave trước. Splintered Bolt mở Laguna Blade từ cấp 1 và bắn thêm tia vào kẻ địch nhiều máu nhất. Dragon Wings cho cưỡi Dragon Slave khi đang bất tử. Mạnh hơn hẳn ở bậc xếp hạng cao." },
  { slug: "dark_seer", name: "Dark Seer", tier: "A", starter: true, winRate: 45.9, avg: 42, roles: ["Waveclear","Support / Control"], souvenirs: ["Pocket Mirror","Keen Beacon"], laterSouvenirs: ["Quantum Knuckles","Claszureme Cloak"], skills: ["Ion Shell","Surge","Vacuum"], skillOrder: true, items: ["timeless_relic","arcanist_armor","trickster_cloak","book_of_the_dead","giants_ring","wand_of_the_brine"], tipEn: "Max Ion Shell first; Vacuum-first builds win the least. Put Ion Shell on Book of the Dead summons. He is not strong alone, so draft damage dealers around him.", tipVi: "Nâng tối đa Ion Shell trước; nâng Vacuum trước có tỷ lệ thắng thấp nhất. Đặt Ion Shell lên lính triệu hồi từ Book of the Dead. Không mạnh khi đánh một mình, nên chọn thêm tướng gây sát thương." },
  { slug: "bex_and_bogg", name: "Bex & Bogg", img: "bex", tier: "C", starter: true, winRate: 34.2, avg: 36.3, roles: ["Support / Control","Tank / Aura"], souvenirs: ["Keen Beacon","Curse Whistle"], laterSouvenirs: ["Phoenix Ash"], skills: ["Eldritch Grasp","Shriek","The Howling Mass"], skillOrder: false, items: ["arcanist_armor","assault","starforge","trickster_cloak","vermillion_robe","spell_prism"], tipEn: "The newest hero, free since 9 December 2026, and still below average. Curse Whistle adds lifesteal to Shriek. Engorger's Orb grows The Howling Mass. Plays best beside Legion Commander or Marci.", tipVi: "Tướng mới nhất, miễn phí từ 9/12/2026 và vẫn dưới trung bình. Curse Whistle thêm hút máu cho Shriek. Engorger's Orb làm The Howling Mass to dần. Hợp nhất khi đi cùng Legion Commander hoặc Marci." },
  { slug: "sniper", name: "Sniper", tier: "B", starter: false, winRate: 42.6, avg: 42, roles: ["Boss Killer","Waveclear"], souvenirs: ["Training Scope","Zaru'Kina Cape"], laterSouvenirs: ["Gatling Core"], skills: ["Shrapnel","Take Aim","Headshot"], skillOrder: true, items: ["ballista","apex","vindicators_axe","watchers_gaze","treads_of_ermacor","paladin_sword"], tipEn: "The fastest Cogliacci kills are almost all Snipers with Training Scope: it unlocks Assassinate at level 1 and every Captain killed with it boosts him permanently. Weak early, so bring teammates who clear the first arenas.", tipVi: "Hầu hết các lần hạ Cogliacci nhanh nhất là Sniper cầm Training Scope: mở Assassinate từ cấp 1 và mỗi Captain bị hạ bằng chiêu này tăng sức mạnh vĩnh viễn. Yếu đầu trận nên cần đồng đội dọn các phòng đầu." },
  { slug: "ursa", name: "Ursa", tier: "C", starter: false, winRate: 34, avg: 36.3, roles: ["Boss Killer","Tank / Aura"], souvenirs: ["Yurnero's Katana","Fishing Pole"], laterSouvenirs: ["Snowball from Cobalt"], skills: ["Fury Swipes","Overpower","Earthshock"], skillOrder: false, items: ["swift_blink","vindicators_axe","penta_edged_sword","apex","watchers_gaze","treads_of_ermacor"], tipEn: "A single-target boss killer that currently wins below average. Dirty Claws makes Earthshock apply Fury Swipes. Bear Scout's Sash summons bear cubs. Best next to Legion Commander, Largo and Marci.", tipVi: "Chuyên hạ Boss đơn mục tiêu nhưng tỷ lệ thắng hiện dưới trung bình. Dirty Claws giúp Earthshock cộng dồn Fury Swipes. Bear Scout's Sash gọi gấu con. Hợp nhất với Legion Commander, Largo và Marci." },
  { slug: "marci", name: "Marci", tier: "A", starter: false, winRate: 47, avg: 42, roles: ["Boss Killer","Support / Control"], souvenirs: ["Tempest Wraps","Snowball from Cobalt"], laterSouvenirs: ["Flightless Tachi","Springstep Boots"], skills: ["Bodyguard","Rebound","Dispose"], skillOrder: true, items: ["apex","giants_ring","overwhelming_blink","arcanist_armor","vindicators_axe","penta_edged_sword"], tipEn: "The best partner for Legion Commander: the pair wins about 55% together. Royal Escort Sash turns Bodyguard into an aura that shields nearby allies. Springstep Boots unlocks Unleash at level 1.", tipVi: "Đồng đội tốt nhất của Legion Commander: cặp này thắng khoảng 55%. Royal Escort Sash biến Bodyguard thành hào quang tạo khiên cho đồng đội gần. Springstep Boots mở Unleash từ cấp 1." },
  { slug: "largo", name: "Largo", tier: "A", starter: false, winRate: 49, avg: 42, roles: ["Support / Control","Tank / Aura"], souvenirs: ["Frogling Flippers","Fundamental Threads"], laterSouvenirs: ["Shadow Priest's Chasuble","Grand Magus Staff"], skills: ["Frogstomp","Croak of Genius","Catchy Lick"], skillOrder: true, items: ["arcanist_armor","wind_waker","trickster_cloak","vermillion_robe","assault","timeless_relic"], tipEn: "The best 100-Cog unlock by win rate. Frogling Flippers makes Frogstomp scale with Strength. Max Frogstomp first; Croak of Genius first is just as good. Stomping Metronome unlocks Amphibian Rhapsody at level 1.", tipVi: "Tướng 100 Cogs đáng mở nhất theo tỷ lệ thắng. Frogling Flippers giúp Frogstomp mạnh theo Strength. Nâng tối đa Frogstomp trước; nâng Croak of Genius trước cũng tốt ngang. Stomping Metronome mở Amphibian Rhapsody từ cấp 1." },
  { slug: "oracle", name: "Oracle", tier: "A", starter: false, winRate: 42.9, avg: 36.3, roles: ["Support / Control"], souvenirs: ["False Prophet's Manuscripts","Keen Beacon"], laterSouvenirs: ["Shadow Priest's Chasuble"], skills: ["Purifying Flames","Fate's Edict","False Promise"], skillOrder: false, items: ["telescope","apex","trident","trickster_cloak","arcanist_armor","timeless_relic"], tipEn: "The strongest hero added on 10 December. False Prophet's Manuscripts gives stacking speed and damage, though it was cut on 17 December from 20% to 15% damage per stack. False Promise buys time for a dying ally.", tipVi: "Tướng mạnh nhất trong đợt bổ sung 10/12. False Prophet's Manuscripts cộng dồn tốc độ và sát thương, nhưng đã bị giảm ngày 17/12 từ 20% xuống 15% mỗi điểm. False Promise câu giờ cho đồng đội sắp gục." },
  { slug: "venomancer", name: "Venomancer", tier: "B", starter: false, winRate: 44.9, avg: 42, roles: ["Waveclear","Support / Control"], souvenirs: ["Keen Beacon","Serpent Locket"], laterSouvenirs: ["Frogling Bell"], skills: ["Snakekiss"], skillOrder: true, items: ["trickster_cloak","ristuls_devotion","spell_prism","apex","ballista","timeless_relic"], tipEn: "Max Snakekiss first, never Venomous Gale. Serpent Locket makes Snakekiss allies burst Poison Sting, so pair him with fast attackers. Players report that Noxious Plague on huge groups can crash the game.", tipVi: "Nâng tối đa Snakekiss trước, đừng nâng Venomous Gale trước. Serpent Locket giúp đồng đội có Snakekiss kích nổ Poison Sting, nên đi cùng tướng đánh nhanh. Người chơi báo Noxious Plague lên nhóm quái quá đông có thể làm văng game." },
  { slug: "mirana", name: "Mirana", tier: "B", starter: false, winRate: 44.8, avg: 42, roles: ["Boss Killer","Waveclear"], souvenirs: ["Gatling Core","Side Gunner"], laterSouvenirs: ["Moonstrider Saddle"], skills: ["Starstorm","Sacred Arrow","Leap"], skillOrder: true, items: ["trident","ballista","satanic","apex","vindicators_axe","timeless_relic"], tipEn: "Max Starstorm first. Starcaller's Sight turns it into a channeled meteor shower. Moonstrider Saddle makes Leap immune to damage and debuffs and shares its bonuses with allies where you land.", tipVi: "Nâng tối đa Starstorm trước. Starcaller's Sight biến chiêu này thành mưa sao băng niệm liên tục. Moonstrider Saddle khiến Leap miễn nhiễm sát thương và hiệu ứng xấu, chia sẻ chỉ số cho đồng đội tại điểm đáp." },
  { slug: "windranger", name: "Windranger", img: "windrunner", tier: "B", starter: false, winRate: 39.3, avg: 36.3, roles: ["Boss Killer"], souvenirs: ["Sunbreeze Twine","Bladed Fletchettes"], laterSouvenirs: ["Flightless Tachi"], skills: ["Shackleshot","Windrun","Focus Fire"], skillOrder: false, items: ["trident","ballista","apex","treads_of_ermacor","watchers_gaze","paladin_sword"], tipEn: "Sunbreeze Twine gives 20% damage amplification for 8s per target hit by Shackleshot. Bladed Fletchettes makes Windrun a global aura that fires back whenever an ally evades.", tipVi: "Sunbreeze Twine tăng 20% sát thương trong 8 giây cho mỗi mục tiêu trúng Shackleshot. Bladed Fletchettes biến Windrun thành hào quang toàn bản đồ và bắn trả khi đồng đội né được đòn." },
  { slug: "dawnbreaker", name: "Dawnbreaker", tier: "B", starter: false, winRate: 36.8, avg: 36.3, roles: ["Tank / Aura","Support / Control"], souvenirs: ["Solar Battery","Sunward Armor"], laterSouvenirs: ["Snowball from Cobalt"], skills: ["Starbreaker","Luminosity","Solar Guardian"], skillOrder: false, items: ["apex","vindicators_axe","arcanist_armor","watchers_gaze","penta_edged_sword","paladin_sword"], tipEn: "Solar Battery turns Luminosity into a cheap active that grants 100 attack speed for 5 seconds. A healing frontliner whose win rate climbs sharply with rank. Pairs best with Legion Commander and Oracle.", tipVi: "Solar Battery biến Luminosity thành chiêu chủ động rẻ năng lượng, tăng 100 tốc đánh trong 5 giây. Tuyến đầu biết hồi máu, tỷ lệ thắng tăng mạnh theo bậc xếp hạng. Hợp nhất với Legion Commander và Oracle." },
  { slug: "kez", name: "Kez", tier: "B", starter: false, winRate: 43, avg: 42, roles: ["Boss Killer","Waveclear"], souvenirs: ["Yurnero's Katana","Side Gunner"], laterSouvenirs: ["Adept's Talon"], skills: ["Echo Slash","Kazurai Katana","Grappling Claw"], skillOrder: true, items: ["apex","vindicators_axe","swift_blink","trident","watchers_gaze","penta_edged_sword"], tipEn: "Max Echo Slash first. Resonant Uchigatana makes it hit behind you as well. Shadowhawk's Charm unlocks Raven's Veil at level 1 for the whole team, and popping its marks lowers your cooldowns.", tipVi: "Nâng tối đa Echo Slash trước. Resonant Uchigatana giúp chiêu này đánh cả phía sau. Shadowhawk's Charm mở Raven's Veil từ cấp 1 cho cả đội, và kích nổ dấu ấn sẽ giảm hồi chiêu." },
  { slug: "muerta", name: "Muerta", tier: "B", starter: false, winRate: 41.8, avg: 42, roles: ["Boss Killer","Waveclear"], souvenirs: ["Gorgon's Gem","Side Gunner"], laterSouvenirs: ["Gatling Core"], skills: ["Gunslinger","Dead Shot","The Calling"], skillOrder: true, items: ["ballista","devastator","vindicators_axe","wind_waker","apex","treads_of_ermacor"], tipEn: "Max Gunslinger first. Deadeye Flintlocks fires half-damage Dead Shots when Gunslinger procs, at most once every 2 seconds. Veilwalker's Shroud unlocks Pierce the Veil at level 1 and extends it with every kill.", tipVi: "Nâng tối đa Gunslinger trước. Deadeye Flintlocks bắn thêm Dead Shot nửa sát thương khi Gunslinger kích hoạt, tối đa 2 giây một lần. Veilwalker's Shroud mở Pierce the Veil từ cấp 1 và kéo dài thêm theo mỗi mạng hạ gục." },
  { slug: "arc_warden", name: "Arc Warden", tier: "B", starter: false, winRate: 39.2, avg: 36.3, roles: ["Boss Killer","Support / Control"], souvenirs: ["Keen Beacon","Blastfire Wraith"], laterSouvenirs: ["Snowball from Cobalt"], skills: ["Spark Wraith","Magnetic Field","Tempest Double"], skillOrder: false, items: ["watchers_gaze","ballista","trident","satanic","paladin_sword","moon_shard"], tipEn: "Wins about 55% beside Legion Commander, and the strongest listed squads are built on that pair plus Marci. Blastfire Wraith releases a Spark Wraith every 3 attacks. Double Bubble adds Magnetic Field charges.", tipVi: "Thắng khoảng 55% khi đi cùng Legion Commander; các đội hình mạnh nhất đều xoay quanh cặp này và Marci. Blastfire Wraith thả Spark Wraith sau mỗi 3 đòn đánh. Double Bubble thêm lượt dùng Magnetic Field." },
  { slug: "invoker", name: "Invoker", tier: "D", starter: false, winRate: 31.4, avg: 36.3, roles: ["Waveclear","Support / Control"], souvenirs: ["Buluphont's Aureal Halo","Gorgon's Gem"], laterSouvenirs: ["Staff of the Scion"], skills: ["Chaos Meteor","Deafening Blast","Alacrity"], skillOrder: false, items: ["timeless_relic","spell_prism","force_boots","ristuls_devotion","trident","wind_waker"], tipEn: "One of the two weakest heroes right now, so not a good early unlock. Buluphont's Aureal Halo makes Deafening Blast confuse enemies. Gaster's Focusing Lens adds fireball attacks to Alacrity.", tipVi: "Một trong hai tướng yếu nhất hiện tại, không nên mở sớm. Buluphont's Aureal Halo khiến Deafening Blast làm địch hoảng loạn. Gaster's Focusing Lens thêm đòn đánh cầu lửa cho Alacrity." },
  { slug: "troll_warlord", name: "Troll Warlord", tier: "C", starter: false, winRate: 39, avg: 42, roles: ["Boss Killer"], souvenirs: ["Yurnero's Katana","Side Gunner"], laterSouvenirs: ["Berserker's Kit"], skills: ["Whirling Axes (Ranged)","Fervor","Berserker's Rage"], skillOrder: true, items: ["penta_edged_sword","apex","vindicators_axe","watchers_gaze","ballista","berserkers_sabatons"], tipEn: "Max ranged Whirling Axes first. Hypnotic Salts unlocks Battle Trance at level 1 and extends it with every kill. With Berserker's Kit, each enemy your axes hit also takes an instant 50% damage attack, with Maim and Ensnare at half strength.", tipVi: "Nâng tối đa Whirling Axes (Ranged) trước. Hypnotic Salts mở Battle Trance từ cấp 1 và kéo dài thêm theo mỗi mạng hạ gục. Với Berserker's Kit, mỗi kẻ địch trúng rìu chịu thêm một đòn đánh 50% sát thương, kèm Maim và Ensnare ở nửa hiệu lực." },
  { slug: "snapfire", name: "Snapfire", tier: "C", starter: false, winRate: 40.4, avg: 42, roles: ["Waveclear","Support / Control"], souvenirs: ["Spread Shooter","Side Gunner"], laterSouvenirs: ["Autocannon"], skills: ["Lil' Shredder","Scatterblast","Firesnap Cookie"], skillOrder: true, items: ["ballista","apex","paladin_sword","vindicators_axe","watchers_gaze","slippers_of_the_abyss"], tipEn: "Has one of the two widest Antique pools (17), handy for the collection. Spread Shooter makes Lil' Shredder hit two more enemies. Autocannon unlocks Mortimer Kisses at level 1 and fires Scatterblast by itself.", tipVi: "Sở hữu một trong hai bể Antique rộng nhất (17 món), rất tiện để sưu tập. Spread Shooter giúp Lil' Shredder trúng thêm 2 mục tiêu. Autocannon mở Mortimer Kisses từ cấp 1 và tự bắn Scatterblast." },
  { slug: "axe", name: "Axe", tier: "B", starter: false, winRate: 41.6, avg: 42, roles: ["Tank / Aura","Waveclear"], souvenirs: ["Raging Rotor","Fundamental Threads"], laterSouvenirs: ["Rizzrak's Saw"], skills: ["Counter Helix","Battle Hunger","Berserker's Call"], skillOrder: true, items: ["timeless_relic","arcanist_armor","wind_waker","penta_edged_sword","spell_prism","vermillion_robe"], tipEn: "Raging Rotor lets you cast Counter Helix yourself with no cooldown. Bloody Banner extends Berserker's Call to 7 seconds and doubles Helix triggers. Do not start with Rigwarl's Backplate.", tipVi: "Raging Rotor cho tự dùng Counter Helix không cần hồi chiêu. Bloody Banner kéo dài Berserker's Call lên 7 giây và nhân đôi tốc độ kích hoạt Counter Helix. Đừng khởi đầu bằng Rigwarl's Backplate." },
  { slug: "void_spirit", name: "Void Spirit", tier: "B", starter: false, winRate: 42.4, avg: 42, roles: ["Waveclear","Boss Killer"], souvenirs: ["Dimensional Blade","Xin's Flame"], laterSouvenirs: ["Reverberating Gloves"], skills: ["Aether Remnant","Resonant Pulse","Dissimilate"], skillOrder: true, items: ["moon_shard","satanic","apex","vindicators_axe","devastator","ristuls_devotion"], tipEn: "Max Aether Remnant first. Dimensional Blade unlocks Astral Step at level 1 and makes your next 3 attacks cleave far ahead. Aether Echoes leaves Aether Remnants at both ends of every teleport.", tipVi: "Nâng tối đa Aether Remnant trước. Dimensional Blade mở Astral Step từ cấp 1 và khiến 3 đòn đánh kế tiếp quét xa phía trước. Aether Echoes để lại Aether Remnant ở cả hai đầu mỗi lần dịch chuyển." },
  { slug: "techies", name: "Techies", tier: "C", starter: false, winRate: 42.1, avg: 42, roles: ["Waveclear","Support / Control"], souvenirs: ["Keen Beacon","Spare Coil"], laterSouvenirs: ["Stormcrafter's Armor"], skills: ["Reactive Tazer","Sticky Bomb","Blast Off!"], skillOrder: true, items: ["arcanist_armor","wand_of_the_brine","trident","timeless_relic","spell_prism","trickster_cloak"], tipEn: "Max Reactive Tazer first and leave Blast Off! for last. Spare Coil makes the Tazer shock enemies repeatedly. Detonate M.A.D. before you leave a stage or you may lose it for the rest of the run.", tipVi: "Nâng tối đa Reactive Tazer trước, để Blast Off! sau cùng. Spare Coil khiến Reactive Tazer giật điện liên tục. Hãy kích nổ M.A.D. trước khi rời màn, nếu không có thể mất nó đến hết lượt chơi." },
  { slug: "dazzle", name: "Dazzle", tier: "B", starter: false, winRate: 36.3, avg: 36.3, roles: ["Support / Control"], souvenirs: ["Gravedigger's Cloak","Ultimyr Hellchains"], laterSouvenirs: ["Frogling Bell"], skills: ["Shallow Grave","Shadow Wave","Poison Touch"], skillOrder: false, items: ["trident","arcanist_armor","force_boots","greater_crit","watchers_gaze","spell_prism"], tipEn: "A save support: Shallow Grave keeps an ally from dying. Gravedigger's Cloak heals on kills while it is active. Dezun Charm adds a barrier to Shadow Wave. Plays best with Legion Commander, Marci and Timbersaw.", tipVi: "Hỗ trợ cứu mạng: Shallow Grave giữ đồng đội không chết. Gravedigger's Cloak hồi máu khi hạ gục trong lúc chiêu có hiệu lực. Dezun Charm thêm lớp chắn cho Shadow Wave. Hợp nhất với Legion Commander, Marci và Timbersaw." },
  { slug: "keeper_of_the_light", name: "Keeper of the Light", tier: "B", starter: false, winRate: 39.9, avg: 36.3, roles: ["Waveclear","Support / Control"], souvenirs: ["Keen Beacon","Wizard's Staff"], laterSouvenirs: ["Gorgon's Gem"], skills: ["Illuminate","Solar Bind","Chakra Magic"], skillOrder: false, items: ["telescope","arcanist_armor","spell_prism","ristuls_devotion","trident","wind_waker"], tipEn: "Above average among the newer heroes. Wizard's Staff gives phased movement and an area burn in Spirit Form. Celestial Saddle makes Illuminate apply Solar Bind and speed up allies.", tipVi: "Trên trung bình trong nhóm tướng mới. Wizard's Staff cho di chuyển xuyên vật thể và thiêu đốt diện rộng khi ở Spirit Form. Celestial Saddle giúp Illuminate gây Solar Bind và tăng tốc đồng đội." },
  { slug: "mars", name: "Mars", tier: "B", starter: false, winRate: 35.4, avg: 36.3, roles: ["Tank / Aura","Waveclear"], souvenirs: ["Colosseum"], laterSouvenirs: ["Rigwarl's Backplate"], skills: ["God's Rebuke","Spear of Mars","Arena of Blood"], skillOrder: false, items: ["spell_prism","arcanist_armor","octarine_core","wind_waker","apex","havoc_hammer"], tipEn: "Colosseum gives Arena of Blood a second wall, and the bonuses from both stack. Legion Standard adds four soldiers that march with you. Total Rebuke makes Mars blink to the target of God's Rebuke.", tipVi: "Colosseum thêm bức tường thứ hai cho Arena of Blood và chỉ số từ hai tường cộng dồn. Legion Standard thêm bốn lính đi cùng bạn. Total Rebuke khiến Mars dịch chuyển đến mục tiêu của God's Rebuke." },
  { slug: "spirit_breaker", name: "Spirit Breaker", tier: "D", starter: false, winRate: 28.7, avg: 36.3, roles: ["Tank / Aura","Support / Control"], souvenirs: ["Planeshifting Gauntlets"], laterSouvenirs: ["Spectral Prowlers"], skills: ["Charge of Darkness","Bulldoze","Greater Bash"], skillOrder: false, items: ["arcanist_armor","timeless_relic","trident","trickster_cloak","vermillion_robe","wind_waker"], tipEn: "The lowest win rate in the mode, so unlock him last. Heavy Dice heals for 65% of Greater Bash damage. Imperator's Regalia leaves Spirit Clones behind while Bulldoze is active.", tipVi: "Tỷ lệ thắng thấp nhất chế độ này, nên mở sau cùng. Heavy Dice hồi máu bằng 65% sát thương Greater Bash. Imperator's Regalia để lại Spirit Clone khi Bulldoze có hiệu lực." }
];

const ANTIQUES_DATA = [
  { id: "apex", img: "apex", name: "Apex", cost: 7800, slots: 5, en: "+75 primary attribute (Universal heroes: +40 to all), plus the Vambrace bonuses.", vi: "+75 chỉ số chính (tướng Universal: +40 mọi chỉ số), kèm chỉ số của Vambrace.", heroes: "ALL" },
  { id: "spell_prism", img: "spell_prism", name: "Spell Prism", cost: 5400, slots: 3, en: "+15 all attributes, +8 HP regen, +4 mana regen. Spells and items have 20% less cooldown.", vi: "+15 mọi chỉ số, +8 hồi máu, +4 hồi năng lượng. Giảm 20% hồi chiêu của kỹ năng và trang bị.", heroes: "ALL" },
  { id: "vambrace", img: "vambrace", name: "Vambrace", cost: 2000, slots: 4, en: "+15 to a chosen attribute, +10 to the others; switchable. The cheapest Antique, and it upgrades into Apex or Treads of Ermacor.", vi: "+15 chỉ số được chọn, +10 các chỉ số còn lại; có thể đổi. Antique rẻ nhất, nâng cấp thành Apex hoặc Treads of Ermacor.", heroes: "ALL" },
  { id: "arcanist_armor", img: "force_field", name: "Arcanist's Armor", cost: 8250, slots: 7, en: "+250 HP, +5 armor, +30% magic resistance. Active: barrier for nearby allies. Aura: armor and magic resistance.", vi: "+250 máu, +5 giáp, +30% kháng phép. Kích hoạt: lớp chắn cho đồng đội gần. Hào quang: giáp và kháng phép.", heroes: ["axe","bex_and_bogg","crystal_maiden","dark_seer","dawnbreaker","dazzle","keeper_of_the_light","largo","legion_commander","marci","mars","oracle","spirit_breaker","techies","shredder"] },
  { id: "ballista", img: "ballista", name: "Ballista", cost: 6500, slots: 4, en: "+400 attack range (ranged only), +15 Agility. Attacks knock back, with a periodic guaranteed bonus-damage hit.", vi: "+400 tầm đánh (chỉ tướng đánh xa), +15 Agility. Đòn đánh đẩy lùi, định kỳ có một đòn chắc chắn gây thêm sát thương.", heroes: ["arc_warden","gyrocopter","hoodwink","invoker","lina","mirana","muerta","snapfire","sniper","troll_warlord","venomancer","windranger"] },
  { id: "book_of_the_dead", img: "demonicon", name: "Book of the Dead", cost: 6450, slots: 2, en: "+35 Strength, +45 Intelligence. Active: summons 2 demonic warriors and 2 archers for 65s.", vi: "+35 Strength, +45 Intelligence. Kích hoạt: gọi 2 chiến binh và 2 cung thủ quỷ trong 65 giây.", heroes: ["arc_warden","bex_and_bogg","crystal_maiden","dark_seer","dazzle","hoodwink","invoker","keeper_of_the_light","largo","lina","muerta","oracle","snapfire","techies","shredder","venomancer","void_spirit"] },
  { id: "devils_will", img: "devils_will", name: "Devil's Will", cost: 8500, slots: 3, en: "+11 all attributes, +250 HP, +475 mana, +210 cast range. Active: 900 magic damage. Upgrades on Captain kills.", vi: "+11 mọi chỉ số, +250 máu, +475 năng lượng, +210 tầm dùng phép. Kích hoạt: 900 sát thương phép. Mạnh lên khi hạ Captain.", heroes: ["bex_and_bogg","crystal_maiden","invoker","keeper_of_the_light","lina","oracle","techies","shredder","void_spirit"] },
  { id: "elven_tunic", img: "elven_tunic", name: "Elven Tunic", cost: 5500, slots: 5, en: "+60 attack speed, +30% evasion, +6 armor, +30 movement speed.", vi: "+60 tốc đánh, +30% né tránh, +6 giáp, +30 tốc chạy.", heroes: ["axe","dawnbreaker","gyrocopter","kez","legion_commander","lina","marci","mars","mirana","sniper","spirit_breaker","troll_warlord","ursa","void_spirit","windranger"] },
  { id: "force_boots", img: "force_boots", name: "Force Boots", cost: 4800, slots: 5, en: "+115 movement speed, +30 HP regen, +200 cast range. Active: pushes the target 750 units.", vi: "+115 tốc chạy, +30 hồi máu, +200 tầm dùng phép. Kích hoạt: đẩy mục tiêu 750 đơn vị.", heroes: ["arc_warden","bex_and_bogg","crystal_maiden","dark_seer","dazzle","hoodwink","invoker","keeper_of_the_light","largo","lina","mirana","oracle","snapfire","techies","shredder","venomancer"] },
  { id: "giants_ring", img: "giants_ring", name: "Giant's Ring", cost: 5700, slots: 3, en: "+40 Strength, +5 HP regen. You grow larger and deal magic damage per second equal to your Strength.", vi: "+40 Strength, +5 hồi máu. Tướng to ra và gây sát thương phép mỗi giây bằng Strength.", heroes: ["axe","dark_seer","dawnbreaker","kunkka","largo","legion_commander","marci","mars","snapfire","spirit_breaker","techies","shredder","troll_warlord","ursa","venomancer"] },
  { id: "havoc_hammer", img: "havoc_hammer", name: "Havoc Hammer", cost: 5300, slots: 3, en: "+35 damage, +35 Strength, +60 area of effect. Active: pulls enemies in, damages and slows them.", vi: "+35 sát thương, +35 Strength, +60 diện tích ảnh hưởng. Kích hoạt: kéo địch lại gần, gây sát thương và làm chậm.", heroes: ["axe","bex_and_bogg","dark_seer","dawnbreaker","kunkka","largo","legion_commander","mars","snapfire","spirit_breaker","techies","shredder"] },
  { id: "khanda", img: "angels_demise", name: "Khanda", cost: 4600, slots: 5, en: "+32 damage, +6 all attributes. Periodically adds magic damage to your next spell.", vi: "+32 sát thương, +6 mọi chỉ số. Định kỳ cộng thêm sát thương phép vào kỹ năng kế tiếp.", heroes: ["arc_warden","hoodwink","largo","lina","oracle","sniper"] },
  { id: "minotaur_horn", img: "minotaur_horn", name: "Minotaur Horn", cost: 3925, slots: 5, en: "+20 Strength, +350 HP, +25% slow resistance. Active: charge an enemy, stunning it and damaging everything in the path.", vi: "+20 Strength, +350 máu, +25% kháng làm chậm. Kích hoạt: lao vào địch, gây choáng và sát thương trên đường đi.", heroes: ["axe","dark_seer","dawnbreaker","kunkka","legion_commander","marci","mars","spirit_breaker","shredder"] },
  { id: "paladin_sword", img: "paladin_sword", name: "Paladin Sword", cost: 4850, slots: 4, en: "+45 damage, +20 Strength, +20% lifesteal, +10% spell lifesteal, +30% slow resistance.", vi: "+45 sát thương, +20 Strength, +20% hút máu, +10% hút máu phép, +30% kháng làm chậm.", heroes: ["arc_warden","axe","bex_and_bogg","crystal_maiden","dark_seer","dawnbreaker","gyrocopter","invoker","keeper_of_the_light","kez","kunkka","largo","legion_commander","lina","marci","mars","mirana","muerta","oracle","snapfire","sniper","spirit_breaker","shredder","troll_warlord","ursa","venomancer","void_spirit","windranger"] },
  { id: "penta_edged_sword", img: "penta_edged_sword", name: "Penta-Edged Sword", cost: 6500, slots: 4, en: "+87 damage, +7 armor, +100 melee attack range. Every 5s, a critical hit that slows.", vi: "+87 sát thương, +7 giáp, +100 tầm đánh cận chiến. Mỗi 5 giây có một đòn chí mạng làm chậm.", heroes: ["axe","dawnbreaker","kez","kunkka","legion_commander","marci","mars","troll_warlord","ursa"] },
  { id: "princes_knife", img: "princes_knife", name: "Prince's Knife", cost: 4975, slots: 8, en: "+26 damage, +200 HP, +18% magic resistance. Attacks periodically hex. Its spell-damage reduction does not work on bosses.", vi: "+26 sát thương, +200 máu, +18% kháng phép. Đòn đánh định kỳ gây hex. Phần giảm sát thương phép không có tác dụng lên Boss.", heroes: ["arc_warden","gyrocopter","hoodwink","kez","marci","muerta","spirit_breaker","troll_warlord","ursa","venomancer","void_spirit","windranger"] },
  { id: "slippers_of_the_abyss", img: "slippers_of_the_abyss", name: "Slippers of the Abyss", cost: 5700, slots: 6, en: "+65 movement speed, +25% lifesteal, +20% evasion, +6 armor. Active: run through units with bonus attack and movement speed.", vi: "+65 tốc chạy, +25% hút máu, +20% né tránh, +6 giáp. Kích hoạt: chạy xuyên đơn vị, tăng tốc đánh và tốc chạy.", heroes: ["gyrocopter","kez","kunkka","legion_commander","lina","marci","mirana","muerta","snapfire","sniper","spirit_breaker","troll_warlord","ursa","venomancer","void_spirit"] },
  { id: "telescope", img: "spy_gadget", name: "Telescope", cost: 5415, slots: 5, en: "+20 Intelligence, +15 Agility, +15 Strength, +150 cast range. Aura: nearby allies gain cast range, ranged allies gain attack range.", vi: "+20 Intelligence, +15 Agility, +15 Strength, +150 tầm dùng phép. Hào quang: đồng đội gần tăng tầm dùng phép, tướng đánh xa tăng tầm đánh.", heroes: ["crystal_maiden","dazzle","hoodwink","invoker","keeper_of_the_light","largo","lina","muerta","oracle","snapfire","sniper","techies","venomancer"] },
  { id: "timeless_relic", img: "timeless_relic", name: "Timeless Relic", cost: 4650, slots: 3, en: "+35 Intelligence, +225 HP, +15% spell damage, +15% debuff duration.", vi: "+35 Intelligence, +225 máu, +15% sát thương phép, +15% thời gian hiệu ứng xấu.", heroes: ["arc_warden","axe","bex_and_bogg","crystal_maiden","dark_seer","dawnbreaker","dazzle","gyrocopter","hoodwink","invoker","keeper_of_the_light","kunkka","largo","lina","mars","mirana","muerta","oracle","snapfire","sniper","spirit_breaker","techies","shredder","venomancer","void_spirit"] },
  { id: "treads_of_ermacor", img: "treads_of_ermacor", name: "Treads of Ermacor", cost: 5400, slots: 7, en: "+70 movement speed, +30 attack speed, +30 to a chosen attribute, +12 to the others; switchable.", vi: "+70 tốc chạy, +30 tốc đánh, +30 chỉ số được chọn, +12 các chỉ số còn lại; có thể đổi.", heroes: ["arc_warden","axe","bex_and_bogg","dark_seer","dawnbreaker","dazzle","gyrocopter","hoodwink","invoker","kez","kunkka","legion_commander","lina","marci","mars","mirana","muerta","snapfire","sniper","troll_warlord","ursa","void_spirit","windranger"] },
  { id: "trickster_cloak", img: "trickster_cloak", name: "Trickster Cloak", cost: 5925, slots: 7, en: "+10 armor, +25% magic resistance, +35 movement speed. Active: shares armor, speed and a 550 barrier for 7s.", vi: "+10 giáp, +25% kháng phép, +35 tốc chạy. Kích hoạt: chia sẻ giáp, tốc độ và lớp chắn 550 trong 7 giây.", heroes: ["bex_and_bogg","crystal_maiden","dark_seer","dazzle","hoodwink","keeper_of_the_light","largo","mirana","oracle","snapfire","spirit_breaker","techies","shredder","venomancer","windranger"] },
  { id: "trident", img: "trident", name: "Trident", cost: 7000, slots: 6, en: "+30 all attributes, +30 damage, +30 attack speed, +15% movement speed, +15% spell damage, +30% cast speed.", vi: "+30 mọi chỉ số, +30 sát thương, +30 tốc đánh, +15% tốc chạy, +15% sát thương phép, +30% tốc độ niệm phép.", heroes: ["arc_warden","bex_and_bogg","dazzle","invoker","keeper_of_the_light","kez","mirana","oracle","spirit_breaker","techies","venomancer","void_spirit","windranger"] },
  { id: "vermillion_robe", img: "crimson_robe", name: "Vermillion Robe", cost: 9425, slots: 6, en: "+300 HP, +60 damage, +6 armor, +25% evasion. Active: allies block damage, then it erupts. Also burns nearby enemies.", vi: "+300 máu, +60 sát thương, +6 giáp, +25% né tránh. Kích hoạt: đồng đội chặn sát thương rồi phát nổ. Thiêu đốt địch xung quanh.", heroes: ["axe","bex_and_bogg","dawnbreaker","kunkka","largo","legion_commander","marci","mars","spirit_breaker","shredder","venomancer"] },
  { id: "vindicators_axe", img: "vindicators_axe", name: "Vindicator's Axe", cost: 6250, slots: 5, en: "+60 damage, +30 attack speed, +20 Agility, +22% lifesteal. Active: attack and movement speed while silenced.", vi: "+60 sát thương, +30 tốc đánh, +20 Agility, +22% hút máu. Kích hoạt: tăng tốc đánh và tốc chạy nhưng tự câm lặng.", heroes: ["dawnbreaker","gyrocopter","kez","legion_commander","lina","marci","mirana","muerta","snapfire","sniper","spirit_breaker","troll_warlord","ursa","venomancer","void_spirit","windranger"] },
  { id: "wand_of_the_brine", img: "wand_of_the_brine", name: "Wand of the Brine", cost: 5400, slots: 3, en: "+50 Intelligence, +10% spell damage. Active: an ally is invulnerable and heals 130 HP per second for 3s.", vi: "+50 Intelligence, +10% sát thương phép. Kích hoạt: một đồng đội bất tử và hồi 130 máu mỗi giây trong 3 giây.", heroes: ["bex_and_bogg","crystal_maiden","dark_seer","dazzle","hoodwink","keeper_of_the_light","largo","lina","muerta","oracle","snapfire","techies","venomancer","void_spirit"] },
  { id: "watchers_gaze", img: "watchers_gaze", name: "Watcher's Gaze", cost: 5975, slots: 4, en: "+80 damage, +8 armor, +8 HP regen. Active: petrifies enemies in a cone. Attacks reduce armor.", vi: "+80 sát thương, +8 giáp, +8 hồi máu. Kích hoạt: hóa đá địch trong hình nón. Đòn đánh trừ giáp.", heroes: ["arc_warden","dawnbreaker","dazzle","gyrocopter","hoodwink","kez","kunkka","legion_commander","snapfire","sniper","troll_warlord","ursa","windranger"] }
];

const HERO_BY_SLUG = Object.fromEntries(HEROES_31.map(h => [h.slug, h]));
const ANTIQUE_BY_ID = Object.fromEntries(ANTIQUES_DATA.map(a => [a.id, a]));
ANTIQUES_DATA.forEach(a => {
  a.everyHero = a.heroes === 'ALL';
  if (a.everyHero) a.heroes = HEROES_31.map(h => h.slug);
});
HEROES_31.forEach(h => {
  h.antiques = ANTIQUES_DATA.filter(a => a.heroes.includes(h.slug));
});

const ANTIQUE_GOAL = 22;
const ANTIQUE_ROUTE = [
  { hero: 'crystal_maiden', color: 'text-sky-300', ids: ['vambrace', 'devils_will', 'book_of_the_dead', 'trickster_cloak', 'telescope', 'wand_of_the_brine', 'force_boots', 'timeless_relic'] },
  { hero: 'legion_commander', color: 'text-rose-300', ids: ['penta_edged_sword', 'minotaur_horn', 'havoc_hammer', 'giants_ring', 'elven_tunic', 'slippers_of_the_abyss', 'paladin_sword', 'vindicators_axe'] },
  { hero: 'hoodwink', color: 'text-emerald-300', ids: ['ballista', 'khanda', 'princes_knife', 'watchers_gaze', 'treads_of_ermacor', 'spell_prism'] }
];

const SACKS = 'Dark Carnival Candy Sacks';
const MIDWAY_ACHIEVEMENTS = [
  { id: 'play_once', name: 'Play Midway of Madness', reward: `5 ${SACKS}`, en: 'Play one run.', vi: 'Chơi một lượt.' },
  { id: 'win_clown', name: 'Defeat Cogliacci on Clown', reward: 'The Puppet King Ringmaster set', en: 'Win on Clown.', vi: 'Thắng ở Clown.' },
  { id: 'win_joker', name: 'Defeat Cogliacci on Joker', reward: ':cogscream: Emoticon', en: 'Win on Joker.', vi: 'Thắng ở Joker.' },
  { id: 'win_jester', name: 'Defeat Cogliacci on Jester', reward: ':cogslander: Emoticon', en: 'Win on Jester.', vi: 'Thắng ở Jester.' },
  { id: 'win_harlequin', name: 'Defeat Cogliacci on Harlequin', reward: ':apexcog: Emoticon', en: 'Win on Harlequin, including the Encore.', vi: 'Thắng ở Harlequin, gồm cả Encore.' },
  { id: 'win_puppet_king', name: 'Defeat Cogliacci on Puppet King', reward: 'The Cosmic King Ringmaster set', en: 'Win on Puppet King.', vi: 'Thắng ở Puppet King.' },
  { id: 'win_insanity', name: 'Defeat Cogliacci on Insanity', reward: 'Cogliacci voice line', en: 'Win on Insanity.', vi: 'Thắng ở Insanity.' },
  { id: 'win_all_heroes', name: 'Defeat Cogliacci with Every Hero', reward: 'Cosmic Chaos Baby Roshan courier', en: 'Win on Puppet King or higher with all 31 heroes.', vi: 'Thắng ở Puppet King trở lên với cả 31 tướng.' },
  { id: 'no_lives', name: 'No Lives Bought', reward: `5 ${SACKS}`, en: 'Win on Jester or higher without buying a life.', vi: 'Thắng ở Jester trở lên mà không mua mạng.' },
  { id: 'dmg_1m', name: 'Deal 1,000,000 Damage', reward: 'Ringmaster and Cogliacci Spray', en: 'In a single run that you win.', vi: 'Trong một lượt chơi thắng.' },
  { id: 'three_stars', name: '3 Stars in Every Room', reward: ':cognash: Emoticon', en: 'And defeat Cogliacci in the same run.', vi: 'Và hạ Cogliacci trong cùng lượt.' },
  { id: 'lvl8_skill', name: 'Level 8 Ability', reward: 'Tidehunter Spray', en: 'Raise a basic ability or ultimate to level 8.', vi: 'Nâng một kỹ năng thường hoặc chiêu cuối lên cấp 8.' },
  { id: 'eggmund', name: 'Double or Nothing', reward: ':cogseethe: Emoticon', en: 'Win Double or Nothing with Eggmund (Joker or higher).', vi: 'Thắng Double or Nothing với Eggmund (từ Joker trở lên).' },
  { id: 'big_top_brawl', name: 'Big Top Brawl', reward: ':cog67: Emoticon', en: 'Be the last one standing.', vi: 'Là người cuối cùng còn đứng vững.' },
  { id: 'unlock_hero', name: 'Unlock a Hero', reward: 'Cogliacci voice line', en: 'Costs 100 Cogs.', vi: 'Tốn 100 Cogs.' },
  { id: 'unlock_all', name: 'Unlock Every Hero', reward: 'Cogliacci voice line', en: 'Own all the unlockable heroes.', vi: 'Mở khóa toàn bộ tướng.' },
  { id: 'point_1', name: 'Earn an Upgrade Point', reward: ':cogcool: Emoticon', en: 'Costs 20 Cogs.', vi: 'Tốn 20 Cogs.' },
  { id: 'point_40', name: 'Earn 40 Upgrade Points', reward: 'Cogliacci voice line', en: '2,360 Cogs in total.', vi: 'Tổng cộng 2.360 Cogs.' },
  { id: 'point_80', name: 'Earn 80 Upgrade Points', reward: 'Dark Carnival Ward', en: '7,920 Cogs in total.', vi: 'Tổng cộng 7.920 Cogs.' },
  { id: 'craft_1', name: 'Build an Antique', reward: ':cogliacci: Emoticon', en: 'Vambrace is the cheapest (2,000 gold).', vi: 'Vambrace rẻ nhất (2.000 vàng).' },
  { id: 'craft_21', name: 'Build 22 Different Antiques', reward: `10 ${SACKS}`, en: 'Any 22 of the 26.', vi: '22 món bất kỳ trong 26 món.' },
  { id: 'all_souvenirs', name: 'Collect Every Souvenir', reward: `10 ${SACKS}`, en: 'Beat the first boss of the run for a Souvenir to count.', vi: 'Phải hạ Boss đầu tiên thì Souvenir mới được tính.' },
  { id: 'kills_10k', name: 'Kill 10,000 Enemies', reward: ':cogchamp: Emoticon', en: 'Across all runs.', vi: 'Tính trên mọi lượt chơi.' },
  { id: 'heal_1m', name: 'Heal 1,000,000 Health', reward: 'Cogliacci voice line', en: 'Across all runs.', vi: 'Tính trên mọi lượt chơi.' },
  { id: 'gold_1m', name: 'Earn 1,000,000 Gold', reward: 'Slark Spray', en: 'Across all runs.', vi: 'Tính trên mọi lượt chơi.' },
  { id: 'reach_aghanim', name: 'Reach The Apex Mage', reward: 'Chat wheel voice line', en: 'Secret, Insanity only.', vi: 'Bí mật, chỉ có ở Insanity.' },
  { id: 'beat_aghanim', name: 'Defeat The Apex Mage', reward: 'Chat wheel voice line', en: 'Secret, Insanity only.', vi: 'Bí mật, chỉ có ở Insanity.' },
  { id: 'completionist', name: 'Complete Every Achievement', reward: 'Completionist Trophy', en: 'Finish the other 27.', vi: 'Hoàn thành 27 thành tựu còn lại.' }
];

// Each node is [point cost, English effect, Vietnamese effect]. Nodes unlock in order.
// appState.strangePts stores the points spent per path, always at a node boundary.
const STRANGE_PATHS = [
  { id: 'power', name: 'Power', en: 'Attributes and a starting Augment.', vi: 'Chỉ số và một Augment khởi đầu.', nodes: [
    [1, '+3 primary attribute', '+3 chỉ số chính'], [1, '+3 primary attribute', '+3 chỉ số chính'], [1, '+2 all attributes', '+2 mọi chỉ số'], [3, 'Random common Augment at start', 'Một Augment common ngẫu nhiên đầu trận'],
    [2, '+3 primary attribute', '+3 chỉ số chính'], [2, 'Starting Augment +1 rarity', 'Augment khởi đầu tăng 1 độ hiếm'], [2, '+3 all attributes', '+3 mọi chỉ số'], [6, 'Starting Augment +1 rarity', 'Augment khởi đầu tăng 1 độ hiếm']] },
  { id: 'attack', name: 'Attack', en: 'For right-click carries.', vi: 'Dành cho chủ lực đánh tay.', nodes: [
    [1, '+4 attack damage', '+4 sát thương'], [1, '+5 attack speed', '+5 tốc đánh'], [1, '+3 attack damage', '+3 sát thương'], [3, '+80 attack range (melee +40)', '+80 tầm đánh (cận chiến +40)'],
    [2, '+10 attack speed', '+10 tốc đánh'], [2, '+8 attack damage', '+8 sát thương'], [2, '+5% attack speed', '+5% tốc đánh'], [6, '+8% lifesteal', '+8% hút máu']] },
  { id: 'spells', name: 'Spells', en: 'For casters. The only 20-point path.', vi: 'Dành cho pháp sư. Nhánh duy nhất tốn 20 điểm.', nodes: [
    [1, '+40 cast range', '+40 tầm dùng phép'], [1, '+2% spell amplification', '+2% khuếch đại phép'], [1, '+40 cast range', '+40 tầm dùng phép'], [3, '+5% cooldown reduction', '+5% giảm hồi chiêu'],
    [2, '+2% spell amplification', '+2% khuếch đại phép'], [4, '+50 area of effect', '+50 diện tích ảnh hưởng'], [2, '+2% spell amplification', '+2% khuếch đại phép'], [6, '+8% spell lifesteal', '+8% hút máu phép']] },
  { id: 'survival', name: 'Survival', en: 'Resistance, armor and speed.', vi: 'Kháng phép, giáp và tốc chạy.', nodes: [
    [1, '+2% magic resistance', '+2% kháng phép'], [1, '+4 movement speed', '+4 tốc chạy'], [1, '+2 armor', '+2 giáp'], [3, '+4% evasion', '+4% né tránh'],
    [2, '+4 movement speed', '+4 tốc chạy'], [2, '+4% magic resistance', '+4% kháng phép'], [2, '+4 movement speed', '+4 tốc chạy'], [6, '+5% movement speed', '+5% tốc chạy']] },
  { id: 'resources', name: 'Resources', en: 'Health, mana and extra lives.', vi: 'Máu, năng lượng và thêm mạng.', nodes: [
    [1, '+3 max HP per level', '+3 máu tối đa mỗi cấp'], [1, '+3 max mana per level', '+3 năng lượng tối đa mỗi cấp'], [1, 'Potions +5% effective', 'Bình thuốc hiệu quả hơn 5%'], [3, '+1 starting life', '+1 mạng khởi đầu'],
    [2, 'Potions +10% effective', 'Bình thuốc hiệu quả hơn 10%'], [2, '+6 max mana per level', '+6 năng lượng tối đa mỗi cấp'], [2, '+6 max HP per level', '+6 máu tối đa mỗi cấp'], [6, '+1 max life and +1 starting life', '+1 mạng tối đa và +1 mạng khởi đầu']] },
  { id: 'shop', name: 'Shop', en: 'Starting gold, rerolls and shop slots.', vi: 'Vàng khởi đầu, lượt làm mới và ô cửa hàng.', nodes: [
    [1, '+25 starting gold', '+25 vàng khởi đầu'], [1, 'Rerolls cost 5% less', 'Làm mới rẻ hơn 5%'], [1, '+25 starting gold', '+25 vàng khởi đầu'], [3, '+1 Limited Offer', '+1 Limited Offer'],
    [2, '+1 free reroll per run', '+1 lượt làm mới miễn phí mỗi trận'], [2, '+50 starting gold', '+50 vàng khởi đầu'], [2, '+1 free reroll per run', '+1 lượt làm mới miễn phí mỗi trận'], [6, '+1 shop item', '+1 món trong cửa hàng']] },
  { id: 'discounts', name: 'Discounts', en: 'Cheaper items, Augments and lives.', vi: 'Trang bị, Augment và mạng rẻ hơn.', nodes: [
    [1, 'Discounts +1% bigger', 'Giảm giá thêm 1%'], [1, 'Augments 1% cheaper', 'Augment rẻ hơn 1%'], [1, 'Discounts +1% bigger', 'Giảm giá thêm 1%'], [3, 'Lives cost 15% less', 'Mua mạng rẻ hơn 15%'],
    [2, 'Augments 2% cheaper', 'Augment rẻ hơn 2%'], [2, 'Discounts +3% bigger', 'Giảm giá thêm 3%'], [2, 'Augments 2% cheaper', 'Augment rẻ hơn 2%'], [6, '50% chance of an extra discount', '50% có thêm một món giảm giá']] },
  { id: 'fortune', name: 'Fortune', en: 'Luck and Legendary Augments.', vi: 'May mắn và Augment Legendary.', nodes: [
    [1, '+4 Luck', '+4 Luck'], [1, '+4 Luck', '+4 Luck'], [1, '+4 Luck', '+4 Luck'], [3, 'Double chance of Legendary Augments', 'Gấp đôi tỷ lệ Augment Legendary'],
    [2, '+8 Luck', '+8 Luck'], [2, '+8 Luck', '+8 Luck'], [2, '+8 Luck', '+8 Luck'], [6, '+1 shop component with an Augment', '+1 nguyên liệu có sẵn Augment trong cửa hàng']] }
];
STRANGE_PATHS.forEach(p => {
  let sum = 0;
  p.steps = [0, ...p.nodes.map(n => (sum += n[0]))]; // points spent after 0..8 nodes
  p.maxPts = sum;
});
const MAX_POINTS = STRANGE_PATHS.reduce((s, p) => s + p.maxPts, 0);

const STRANGE_PRESETS = {
  clear: {},
  starter10: { resources: 6, power: 3, shop: 1 },
  carry: { attack: 18, power: 12, survival: 6, resources: 3, shop: 1 },
  caster: { spells: 20, power: 12, resources: 6, shop: 2 },
  tank: { survival: 18, resources: 12, discounts: 6, power: 3, shop: 1 },
  max146: Object.fromEntries(STRANGE_PATHS.map(p => [p.id, p.maxPts]))
};

// Items whose CDN file name differs from the id used in saved loadouts.
const ITEM_IMG = { aghanims_scepter: 'ultimate_scepter' };

const STANDARD_ITEM_NAMES = {
  black_king_bar: 'Black King Bar',
  satanic: 'Satanic',
  greater_crit: 'Daedalus',
  octarine_core: 'Octarine Core',
  assault: 'Assault Cuirass',
  wind_waker: 'Wind Waker',
  swift_blink: 'Swift Blink',
  overwhelming_blink: 'Overwhelming Blink',
  moon_shard: 'Moon Shard',
  skadi: 'Eye of Skadi',
  ristuls_devotion: "Ristul's Devotion",
  devastator: 'Parasma',
  starforge: 'Starforge',
  bloodstone: 'Bloodstone',
  shivas_guard: "Shiva's Guard",
  heart: 'Heart of Tarrasque',
  mjollnir: 'Mjollnir',
  monkey_king_bar: 'Monkey King Bar',
  sheepstick: 'Scythe of Vyse',
  refresher: 'Refresher Orb',
  aghanims_scepter: "Aghanim's Scepter",
  boots_of_bearing: 'Boots of Bearing',
  berserkers_sabatons: 'Sabatons of Mordiggian',
  sange_and_yasha: 'Sange and Yasha',
  kaya_and_sange: 'Kaya and Sange',
  vladmir: "Vladmir's Offering",
  butterfly: 'Butterfly',
  silver_edge: 'Silver Edge',
  aeon_disk: 'Aeon Disk',
  eternal_shroud: 'Eternal Shroud',
  revenants_brooch: "Revenant's Brooch",
  guardian_greaves: 'Guardian Greaves',
  pipe: 'Pipe of Insight',
  crimson_guard: 'Crimson Guard',
  abyssal_blade: 'Abyssal Blade',
  blink: 'Blink Dagger',
  basher: 'Skull Basher',
  holy_locket: 'Holy Locket',
  force_staff: 'Force Staff',
  bloodthorn: 'Bloodthorn',
  travel_boots: 'Boots of Travel',
  blade_mail: 'Blade Mail',
  hurricane_pike: 'Hurricane Pike',
  lotus_orb: 'Lotus Orb'
};

// Standard items offered in the loadout editor, after the hero's own Antiques.
const PALETTE_ITEMS = Object.keys(STANDARD_ITEM_NAMES).slice(0, 26);

function itemName(id) {
  return ANTIQUE_BY_ID[id] ? ANTIQUE_BY_ID[id].name : (STANDARD_ITEM_NAMES[id] || id);
}

const ASCENSION_TIERS = [
  { name: '1. Clown', color: 'text-emerald-300', hp: 0, dmg: 0, life: 500, roll: 100, cogs: '+0%', en: 'Cooldowns refresh and Shrines heal fully between rooms.', vi: 'Hồi chiêu được làm mới và Shrine hồi đầy máu giữa các phòng.' },
  { name: '2. Joker', color: 'text-sky-300', hp: 9, dmg: 6, life: 600, roll: 95, cogs: '+10%', en: 'Cooldowns no longer refresh and Shrines no longer heal fully. Eggmund can appear.', vi: 'Hồi chiêu không còn làm mới, Shrine không còn hồi đầy. Eggmund có thể xuất hiện.' },
  { name: '3. Jester', color: 'text-teal-300', hp: 18, dmg: 12, life: 700, roll: 90, cogs: '+20%', en: 'Eldritch Augments and Eldritch Souvenirs start to appear.', vi: 'Bắt đầu xuất hiện Eldritch Augment và Eldritch Souvenir.' },
  { name: '4. Harlequin', color: 'text-[#f5d061]', hp: 27, dmg: 18, life: 800, roll: 85, cogs: '+30%', en: 'Cogliacci gets the Encore. Bosses gain an Eldritch modifier at 50% HP.', vi: 'Cogliacci có thêm Encore. Boss nhận hiệu ứng Eldritch khi còn 50% máu.' },
  { name: '5. Puppet King', color: 'text-purple-300', hp: 36, dmg: 24, life: 800, roll: 80, cogs: '+40%', en: 'Eldritch enemies spawn twice as often. A win unlocks Insanity.', vi: 'Quái Eldritch xuất hiện gấp đôi. Thắng để mở Insanity.' },
  { name: '6+. Insanity: N', color: 'text-rose-300', hp: 39, dmg: 26, life: 800, roll: 75, cogs: '+50% → +100%', endless: true, en: 'Endless scaling. The party plays at its lowest unlocked level. Rubick can appear, which leads to Aghanim.', vi: 'Tăng vô hạn. Cả đội chơi ở cấp thấp nhất đã mở. Rubick có thể xuất hiện, dẫn đến Aghanim.' }
];

const COGLIACCI_ABILITIES = [
  { name: 'Wheel of Wonder', dmg: 'Pure 1,500–2,000', en: '4 waves of rolling wheels. Goes through Black King Bar and Minotaur Horn, so dodge sideways through the gaps.', vi: '4 đợt bánh xe lăn. Xuyên qua Black King Bar và Minotaur Horn, nên phải né ngang qua khe hở.' },
  { name: 'Spotlight & Shadow Hooks', dmg: 'Magical 1,800–2,550', en: 'Everything outside the shrinking light burns 31–41% max HP per second. Stay inside and sidestep the 3 hooks.', vi: 'Ngoài vùng sáng đang thu hẹp mất 31–41% máu tối đa mỗi giây. Ở trong vùng sáng và né 3 móc câu.' },
  { name: 'The Box', dmg: 'Control', en: 'Chasing caskets lock a teammate in a Rescue Box with 30,000+ HP. Focus the box to free them.', vi: 'Các hộp đuổi theo và nhốt đồng đội vào Rescue Box có hơn 30.000 máu. Dồn sát thương phá hộp để cứu.' },
  { name: 'Whip Lash', dmg: 'Magical 2,100–3,100', en: '3 whip cracks along marked lanes, each with a short fear. Step off the marked lane and spread out.', vi: '3 nhát roi theo làn được đánh dấu, mỗi nhát gây sợ hãi ngắn. Rời khỏi làn và giãn đội hình.' },
  { name: 'Unicycle Charge', dmg: 'Physical 1,820–3,120', en: 'A charge with knockback that leaves a slowing toxic cloud. Sidestep at a right angle.', vi: 'Lao xe hất văng và để lại mây độc làm chậm. Né vuông góc với hướng lao.' },
  { name: 'Impalement Arts', dmg: 'Magical 1,800–2,800', en: '4 fans of 8 daggers that bleed 3.5–6% max HP per second. The gaps are widest at 600–900 range.', vi: '4 loạt, mỗi loạt 8 dao, gây chảy máu 3,5–6% máu tối đa mỗi giây. Khe hở rộng nhất ở tầm 600–900.' },
  { name: 'Bounce Attack', dmg: 'Magical 1,500–2,500', en: 'Bouncing balls that stun and leave burning ground. Watch where they land and keep moving.', vi: 'Bóng nảy gây choáng và để lại vùng lửa. Quan sát điểm rơi và di chuyển liên tục.' }
];

const DRILL_ANSWERS = { dodge: 'ansDodge', light: 'ansLight', box: 'ansBox', range: 'ansRange' };

const COGLIACCI_SCENARIOS = [
  { step: 'Wheel of Wonder', correct: 'dodge', promptEn: 'Waves of carnival wheels roll across the whole arena!', promptVi: 'Từng đợt bánh xe rạp xiếc lăn khắp sân đấu!', noteEn: 'The wheels deal pure damage and ignore Black King Bar, so slip sideways through a gap.', noteVi: 'Bánh xe gây sát thương pure và xuyên Black King Bar, nên hãy lách ngang qua khe hở.' },
  { step: 'Spotlight & Shadow Hooks', correct: 'light', promptEn: 'The arena goes dark except for one shrinking beam of light!', promptVi: 'Sân đấu tối sầm, chỉ còn một vùng sáng đang thu hẹp!', noteEn: 'Standing in the dark burns up to 41% of your max HP every second. Get into the light first.', noteVi: 'Đứng trong bóng tối mất tới 41% máu tối đa mỗi giây. Chạy vào vùng sáng trước tiên.' },
  { step: 'The Box', correct: 'box', promptEn: 'A casket has swallowed one of your teammates!', promptVi: 'Một chiếc hộp vừa nuốt đồng đội của bạn!', noteEn: 'The Rescue Box has over 30,000 HP. Everyone should focus it to free the trapped ally.', noteVi: 'Rescue Box có hơn 30.000 máu. Cả đội cần dồn sát thương để cứu đồng đội.' },
  { step: 'Whip Lash', correct: 'dodge', promptEn: 'Cogliacci winds up and marks a lane straight through you!', promptVi: 'Cogliacci vung roi và đánh dấu một làn ngay chỗ bạn đứng!', noteEn: 'Each crack hits the marked lane and causes fear. Step off it, away from teammates.', noteVi: 'Mỗi nhát roi đánh vào làn được đánh dấu và gây sợ hãi. Bước ra khỏi làn, tránh xa đồng đội.' },
  { step: 'Unicycle Charge', correct: 'dodge', promptEn: 'Cogliacci mounts the unicycle and lines up a charge!', promptVi: 'Cogliacci leo lên xe một bánh và nhắm hướng lao tới!', noteEn: 'Sidestep at a right angle to the charge, then stay out of the toxic cloud.', noteVi: 'Né vuông góc với hướng lao rồi tránh xa đám mây độc.' },
  { step: 'Impalement Arts', correct: 'range', promptEn: 'He fans out a fistful of daggers while you stand right next to him!', promptVi: 'Cogliacci xòe cả nắm dao trong khi bạn đang đứng sát!', noteEn: 'The fan spreads with distance. At 600–900 range the gaps are wide enough to stand in.', noteVi: 'Loạt dao tỏa rộng theo khoảng cách. Ở tầm 600–900, khe hở đủ rộng để đứng.' }
];

// =========================================================================
// 4. STATE PERSISTENCE, TOAST NOTIFIER & FLOATING TOOLTIPS
// =========================================================================
const STORAGE_KEY = 'midway_of_madness_command_v3';
const SQUAD_PRESETS = {
  meta: ['legion_commander', 'kunkka', 'sniper', 'gyrocopter'],
  starter: ['legion_commander', 'lina', 'dark_seer', 'gyrocopter']
};

function isObj(v) {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

// Build a complete, valid state from anything: an old save, a hand-edited backup or nothing.
// Heroes that are not in the mode, unknown items and impossible point totals are dropped.
function normalizeState(raw) {
  const src = isObj(raw) ? raw : {};
  const flags = (obj, ids) => Object.fromEntries(ids.filter(id => isObj(obj) && obj[id] === true).map(id => [id, true]));

  const squad = [];
  (Array.isArray(src.squad) ? src.squad : []).forEach(s => {
    if (typeof s === 'string' && Object.hasOwn(HERO_BY_SLUG, s) && !squad.includes(s) && squad.length < 4) squad.push(s);
  });
  SQUAD_PRESETS.meta.concat(SQUAD_PRESETS.starter).forEach(s => {
    if (squad.length < 4 && !squad.includes(s)) squad.push(s);
  });

  const loadouts = {};
  HEROES_31.forEach(h => {
    const saved = isObj(src.squadLoadouts) ? src.squadLoadouts[h.slug] : null;
    if (Array.isArray(saved)) {
      loadouts[h.slug] = saved.filter(id => typeof id === 'string' && (Object.hasOwn(STANDARD_ITEM_NAMES, id) || (Object.hasOwn(ANTIQUE_BY_ID, id) && ANTIQUE_BY_ID[id].heroes.includes(h.slug)))).slice(0, 6);
    } else if (squad.includes(h.slug)) {
      loadouts[h.slug] = [...h.items];
    }
  });

  const pts = {};
  STRANGE_PATHS.forEach(p => {
    const v = isObj(src.strangePts) ? Number(src.strangePts[p.id]) || 0 : 0;
    pts[p.id] = p.steps.filter(s => s <= Math.max(0, v)).pop();
  });

  const best = Number(src.bestDrillMs);
  return {
    lang: src.lang === 'vi' ? 'vi' : 'en',
    craftedAntiques: flags(src.craftedAntiques, ANTIQUES_DATA.map(a => a.id)),
    midwayAchievements: flags(src.midwayAchievements, MIDWAY_ACHIEVEMENTS.map(m => m.id)),
    squad,
    squadLoadouts: loadouts,
    strangePts: pts,
    bestDrillMs: best > 0 && Number.isFinite(best) ? Math.round(best) : null
  };
}

function loadAppState() {
  try {
    return normalizeState(JSON.parse(localStorage.getItem(STORAGE_KEY)));
  } catch (e) {
    return normalizeState(null);
  }
}

let appState = loadAppState();
let activeHeroFilter = 'ALL';
let editingSquadHero = appState.squad[0];
let drillRuntime = { phase: 'ready', startTime: 0, timer: null, scenario: null, streak: 0, ms: 0 };
let toastTimer = null;
let toastHideTimer = null;
let resetArmTimer = null;
let storageWarned = false;

function saveAppState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    if (!storageWarned) {
      storageWarned = true;
      notify(t('saveFailed'), '⚠');
    }
  }
}

function notify(msg, icon = '✦') {
  const banner = document.getElementById('toastBanner');
  document.getElementById('toastIcon').textContent = icon;
  document.getElementById('toastText').textContent = msg;
  clearTimeout(toastTimer);
  clearTimeout(toastHideTimer);
  banner.classList.remove('hidden');
  requestAnimationFrame(() => banner.classList.remove('translate-y-4', 'opacity-0'));
  toastTimer = setTimeout(() => {
    banner.classList.add('translate-y-4', 'opacity-0');
    toastHideTimer = setTimeout(() => banner.classList.add('hidden'), 300);
  }, 3200);
}

// Replace a container's HTML without losing keyboard focus on the card that was used.
function setHtml(id, html) {
  const el = document.getElementById(id);
  const active = document.activeElement;
  const key = active && el.contains(active) ? active.dataset.key : null;
  el.innerHTML = html;
  if (key) {
    const next = [...el.querySelectorAll('[data-key]')].find(n => n.dataset.key === key);
    if (next) next.focus({ preventScroll: true });
  }
}

// Standard items show only their name. Antiques show cost, Augment slots and effect.
function showItemTooltip(e, id) {
  const tip = document.getElementById('floatingTooltip');
  const metaEl = document.getElementById('ftMeta');
  const bodyEl = document.getElementById('ftBody');
  const antique = ANTIQUE_BY_ID[id];

  document.getElementById('ftTitle').textContent = itemName(id);
  metaEl.classList.toggle('hidden', !antique);
  bodyEl.classList.toggle('hidden', !antique);
  if (antique) {
    metaEl.textContent = `Antique • ${antique.cost.toLocaleString('en-US')}g • ${t('augSlots', { n: antique.slots })}`;
    bodyEl.textContent = loc(antique);
  }
  tip.classList.remove('hidden');
  moveItemTooltip(e);
}

function showFocusTooltip(e, el, id) {
  if (el.matches(':focus-visible')) showItemTooltip(e, id);
}

function moveItemTooltip(e) {
  const tip = document.getElementById('floatingTooltip');
  if (tip.classList.contains('hidden')) return;
  const box = e.target.getBoundingClientRect();
  const px = e.clientX === undefined ? box.left : e.clientX;
  const py = e.clientY === undefined ? box.bottom : e.clientY;
  tip.style.left = `${Math.max(10, Math.min(window.innerWidth - tip.offsetWidth - 14, px + 14))}px`;
  tip.style.top = `${Math.max(10, Math.min(window.innerHeight - tip.offsetHeight - 14, py + 14))}px`;
}

function hideItemTooltip() {
  document.getElementById('floatingTooltip').classList.add('hidden');
}

function tooltipAttrs(id) {
  return `data-onmouseenter="showItemTooltip(event, '${id}')" data-onmousemove="moveItemTooltip(event)" data-onmouseleave="hideItemTooltip()" data-onfocus="showFocusTooltip(event, this, '${id}')" data-onblur="hideItemTooltip()"`;
}

// =========================================================================
// 5. LANGUAGE SWITCHING, MODULE NAVIGATION & 3D SPATIAL TILT ENGINE
// =========================================================================
// ==========================================
// GRAPHICS ENGINE: quality setting, 3D world loader, liquid glass, card tilt
// ==========================================
const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const CAN_HOVER = window.matchMedia('(hover: hover)').matches;
// iPhone, iPad and Safari need the HEVC files for transparent video; everything else plays WebM
const IS_WEBKIT = /AppleWebKit/.test(navigator.userAgent) && !/Chrome|Chromium|Android/.test(navigator.userAgent);
const IS_CHROMIUM = !!window.chrome || /Chrome\//.test(navigator.userAgent);
const GFX_KEY = 'midway_gfx';
const GFX_LEVELS = ['ultra', 'balanced', 'off'];
let gfx = readGfx();
let world = null;
let worldLoading = false;
let worldRaf = 0;
let currentModule = 'heroes';

function readGfx() {
  try {
    const saved = localStorage.getItem(GFX_KEY);
    if (GFX_LEVELS.includes(saved)) return saved;
  } catch (e) { /* storage blocked: use the default */ }
  return !CAN_HOVER || (navigator.hardwareConcurrency || 8) <= 4 ? 'balanced' : 'ultra';
}

function cycleGfx() {
  gfx = GFX_LEVELS[(GFX_LEVELS.indexOf(gfx) + 1) % GFX_LEVELS.length];
  try { localStorage.setItem(GFX_KEY, gfx); } catch (e) { /* not saved, still applies now */ }
  applyGfx();
}

function gfxLabel() {
  const btn = document.getElementById('gfxBtn');
  const level = t({ ultra: 'gfxUltra', balanced: 'gfxBalanced', off: 'gfxOff' }[gfx]);
  btn.querySelector('i').textContent = `${t('gfxLabel')}: `;
  btn.querySelector('span').textContent = level;
  btn.setAttribute('aria-label', `${t('gfxLabel')}: ${level}`);
}

function applyGfx() {
  GFX_LEVELS.forEach(l => document.documentElement.classList.toggle(`gfx-${l}`, l === gfx));
  gfxLabel();
  stopWorld();
  if (gfx !== 'off') afterPage(startWorld);
  renderSpotlight();
  bindCardLoops();
  liquidGlass();
}

function stopWorld() {
  cancelAnimationFrame(worldRaf);
  if (!world) return;
  world.dispose();
  world = null;
  // A disposed WebGL canvas cannot be reused with other settings, so swap in a fresh one
  const old = document.getElementById('spatialFxCanvas'), fresh = old.cloneNode();
  fresh.classList.remove('live');
  old.replaceWith(fresh);
}

// The 3D engine is the largest script, so it waits until the page itself is up
function afterPage(fn) {
  const idle = () => (window.requestIdleCallback || setTimeout)(fn);
  if (document.readyState === 'complete') idle(); else window.addEventListener('load', idle, { once: true });
}

async function startWorld() {
  if (gfx === 'off' || world || worldLoading) return;
  worldLoading = true;
  try {
    const { createWorld } = await import('./world.js?v=1344276b');
    if (gfx === 'off') return;
    const canvas = document.getElementById('spatialFxCanvas');
    world = createWorld(canvas, gfx);
    world.goTo(currentModule, true);
    runWorld(canvas);
  } catch (e) {
    // No WebGL or CDN blocked: the painted backdrop stays
    console.warn('3D world unavailable:', e.message);
    world = null;
  } finally {
    worldLoading = false;
  }
}

function worldPixelRatio() {
  return Math.min(window.devicePixelRatio || 1, gfx === 'ultra' ? 1.75 : 1);
}

function runWorld(canvas) {
  const w = world, start = performance.now() - 4000;
  let dpr = worldPixelRatio(), prev = 0, slow = 0, fast = 0, avg = 16, warm = 0;
  w.resize(window.innerWidth, window.innerHeight, dpr);
  w.frame(4);
  canvas.classList.add('live');
  if (REDUCED_MOTION) return;
  const tick = now => {
    if (world !== w) return;
    worldRaf = requestAnimationFrame(tick);
    if (document.hidden) { prev = 0; return; }
    // Once the panels cover the scene, half the frame rate is plenty
    const covered = window.scrollY > window.innerHeight * 0.8 && !w.flying;
    if (prev && now - prev < (covered ? 31 : 7)) return;
    const gap = prev ? now - prev : 16;
    prev = now;
    w.frame((now - start) / 1000);
    // Drop the render resolution on slow machines, raise it again when there is room
    if (covered || ++warm < 40 || gap > 250) return;
    avg += (gap - avg) * 0.06;
    if (avg > 27) { slow++; fast = 0; } else if (avg < 18) { fast++; slow = 0; } else slow = fast = 0;
    if (slow > 45 && dpr > 0.5) { dpr = Math.max(0.5, dpr * 0.8); slow = 0; avg = 20; w.resize(window.innerWidth, window.innerHeight, dpr); }
    if (fast > 600 && dpr < worldPixelRatio()) { dpr = Math.min(worldPixelRatio(), dpr * 1.15); fast = 0; w.resize(window.innerWidth, window.innerHeight, dpr); }
  };
  worldRaf = requestAnimationFrame(tick);
}

function initSpatialEffects() {
  let resizeTimer = 0, lastW = window.innerWidth;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Phones fire resize when the address bar hides; ignore those small height changes
      const small = window.innerWidth === lastW && !CAN_HOVER;
      lastW = window.innerWidth;
      if (world && !small) { world.resize(window.innerWidth, window.innerHeight, Math.min(world.scale, worldPixelRatio())); if (REDUCED_MOTION) world.frame(4); }
      placeActor();
      liquidGlass();
    }, 140);
  });
  if (!REDUCED_MOTION) {
    window.addEventListener('pointermove', e => {
      const x = e.clientX / window.innerWidth * 2 - 1, y = e.clientY / window.innerHeight * 2 - 1;
      if (world) world.point(x, y);
      document.getElementById('heroActor').style.transform = `translate3d(${(-x * 16).toFixed(1)}px, ${(-y * 7).toFixed(1)}px, 0)`;
    }, { passive: true });
  }
  const veil = document.getElementById('worldVeil');
  const dim = () => { veil.style.opacity = Math.min(1, Math.max(0, (window.scrollY - 60) / (window.innerHeight * 0.7))).toFixed(3); };
  window.addEventListener('scroll', dim, { passive: true });
  dim();
  applyGfx();
}

// Real refraction: bends the scene along the rounded rim, like thick glass.
// Needs SVG filters inside backdrop-filter, which only Chromium supports; others keep the plain blur.
function liquidGlass() {
  const defs = document.getElementById('liquidDefs');
  document.querySelectorAll('[data-liquid]').forEach((el, i) => {
    el.style.backdropFilter = '';
    if (!IS_CHROMIUM || gfx !== 'ultra') return;
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
    if (!w || !h) return;
    const s = 2, cw = Math.ceil(w / s), ch = Math.ceil(h / s), rim = 26 / s;
    const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, h / 2, w / 2) / s;
    const c = document.createElement('canvas'); c.width = cw; c.height = ch;
    const x = c.getContext('2d'), img = x.createImageData(cw, ch);
    for (let py = 0; py < ch; py++) for (let px = 0; px < cw; px++) {
      const qx = Math.abs(px + 0.5 - cw / 2) - (cw / 2 - r), qy = Math.abs(py + 0.5 - ch / 2) - (ch / 2 - r);
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.hypot(ox, oy), dist = r - len - Math.min(Math.max(qx, qy), 0);
      let nx = 0, ny = 0;
      if (len > 0) { nx = ox / len; ny = oy / len; } else if (qx > qy) nx = 1; else ny = 1;
      nx *= Math.sign(px + 0.5 - cw / 2); ny *= Math.sign(py + 0.5 - ch / 2);
      const k = dist < rim ? Math.pow(1 - Math.max(0, dist) / rim, 2.2) : 0, o = (py * cw + px) * 4;
      img.data[o] = 128 - nx * k * 127; img.data[o + 1] = 128 - ny * k * 127; img.data[o + 2] = 128; img.data[o + 3] = 255;
    }
    x.putImageData(img, 0, 0);
    const id = `liquid-${i}`;
    document.getElementById(id)?.remove();
    defs.insertAdjacentHTML('beforeend', `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="${el.dataset.liquid || 5}" result="b"/><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="b" in2="m" scale="64" xChannelSelector="R" yChannelSelector="G"/></filter>`);
    el.style.backdropFilter = `url(#${id}) saturate(170%) brightness(1.08)`;
  });
}

function attach3DCardTilt() {
  if (!CAN_HOVER || REDUCED_MOTION) return;
  document.querySelectorAll('.glass-3d-card').forEach(card => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width, y = (e.clientY - rect.top) / rect.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.style.setProperty('--fa', `${(x - 0.5) * 70}deg`);
      card.style.transform = `perspective(950px) rotateX(${((0.5 - y) * 12).toFixed(2)}deg) rotateY(${((x - 0.5) * 14).toFixed(2)}deg) translateY(-5px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

// ==========================================
// ANIMATED HERO CARDS
// Each loop is a small cut of Valve's own hero animation, framed like the card picture.
// Only cards on screen play. Safari cannot show transparent WebM, so it keeps the pictures.
// ==========================================
const CARD_LOOPS = Object.fromEntries(HEROES_31.map(h => [h.img || h.slug, `loops/${h.img || h.slug}.webm`]));
const cardWatcher = new IntersectionObserver(entries => entries.forEach(e => {
  e.target.dataset.seen = e.isIntersecting ? '1' : '';
  playCardLoop(e.target);
}), { rootMargin: '60px' });

function cardLoopsOn() {
  return gfx !== 'off' && !REDUCED_MOTION && !IS_WEBKIT;
}

function playCardLoop(art) {
  let v = art.querySelector('video');
  if (!art.dataset.seen || !cardLoopsOn()) { v?.pause(); return; }
  const src = CARD_LOOPS[art.dataset.loop];
  if (!src) return;
  if (!v) {
    v = document.createElement('video');
    v.muted = v.loop = v.playsInline = true;
    v.setAttribute('aria-hidden', 'true');
    v.onplaying = () => art.classList.add('moving');
    v.onerror = () => { art.classList.remove('moving'); v.remove(); delete CARD_LOOPS[art.dataset.loop]; };
    art.append(v);
    v.src = src;
  }
  v.play().catch(() => {});
}

function bindCardLoops() {
  cardWatcher.disconnect();
  document.querySelectorAll('#heroRosterGrid .art').forEach(art => {
    if (!cardLoopsOn()) { art.querySelector('video')?.remove(); art.classList.remove('moving'); }
    cardWatcher.observe(art);
  });
}

// ==========================================
// HERO SELECT STAGE
// ==========================================
const RENDER_BASE = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/videos/dota_react/heroes/renders';
const TIER_GLOW = { S: '#ffc34d', A: '#b388ff', B: '#58b4ff', C: '#a9b8c9', D: '#ff6478' };
// Where each hero stands inside its video: left, top, right, bottom (0 to 1), then width / height
const ACTOR_BOX = {
  "arc_warden": [0.019, 0.06, 0.881, 0.993, 1.0],
  "axe": [0.019, 0.078, 0.976, 0.915, 1.0],
  "bex": [0.083, 0.012, 0.909, 0.993, 0.833],
  "crystal_maiden": [0.101, 0.076, 0.935, 0.955, 1.0],
  "dark_seer": [0.16, 0.053, 0.924, 0.988, 1.0],
  "dawnbreaker": [0.141, 0.008, 0.794, 0.99, 1.0],
  "dazzle": [0.029, 0.054, 0.908, 0.946, 1.0],
  "gyrocopter": [0.077, 0.124, 0.916, 0.97, 1.0],
  "hoodwink": [0.051, 0.097, 0.956, 0.976, 1.0],
  "invoker": [0.172, 0.147, 0.95, 0.965, 1.0],
  "keeper_of_the_light": [0.119, 0.019, 0.919, 0.973, 1.0],
  "kez": [0.245, 0.015, 0.76, 0.989, 1.0],
  "kunkka": [0.065, 0.028, 0.953, 0.99, 1.0],
  "largo": [0.129, 0.161, 0.902, 0.92, 1.0],
  "legion_commander": [0.137, 0.018, 0.912, 0.99, 1.0],
  "lina": [0.115, 0.053, 0.865, 0.928, 1.0],
  "marci": [0.355, 0.027, 0.678, 0.985, 1.0],
  "mars": [0.042, 0.012, 0.944, 0.989, 1.0],
  "mirana": [0.121, 0.08, 0.94, 0.945, 1.0],
  "muerta": [0.261, 0.053, 0.708, 0.989, 1.0],
  "oracle": [0.145, 0.0, 1.0, 1.0, 1.0],
  "shredder": [0.099, 0.059, 0.928, 0.965, 1.0],
  "snapfire": [0.133, 0.144, 0.98, 0.89, 1.0],
  "sniper": [0.044, 0.076, 0.833, 0.97, 1.0],
  "spirit_breaker": [0.062, 0.079, 0.988, 0.988, 1.0],
  "techies": [0.019, 0.0, 0.955, 0.937, 1.0],
  "troll_warlord": [0.113, 0.088, 0.831, 0.977, 1.0],
  "ursa": [0.131, 0.193, 0.865, 0.922, 1.0],
  "venomancer": [0.191, 0.017, 0.89, 0.977, 1.0],
  "void_spirit": [0.258, 0.0, 0.81, 0.983, 1.0],
  "windrunner": [0.162, 0.03, 0.876, 0.997, 1.0]
};
let spotSlug = null;
let actorToken = 0;

// Transparent bust used on cards, the squad line-up and the dossier
function heroCrop(h) {
  return `crops/${h.img || h.slug}.webp`;
}

// If the transparent art is missing, fall back to the normal portrait
function onHeroCropErr(img, slug) {
  if (retryOnMirror(img)) return;
  delete img.dataset.triedMirror;
  img.onerror = () => onHeroPortraitErr(img);
  img.src = heroPortrait(HERO_BY_SLUG[slug]);
}

function heroStill(h) {
  return `heroes/${h.img || h.slug}.webp`;
}

function heroVideo(h) {
  return IS_WEBKIT ? `${RENDER_BASE}/${h.img || h.slug}.mov` : `heroes/${h.img || h.slug}.webm`;
}

// Scale by the hero's own outline, so everyone stands on the floor at a similar size
function placeActor() {
  const box = document.getElementById('heroActor');
  const el = box && box.querySelector('.actor');
  if (!el || !box.clientHeight) return;
  const [l, top, r, b, ratio] = ACTOR_BOX[el.dataset.img];
  const H = Math.min(box.clientHeight * 0.96 / (b - top), box.clientWidth * 0.98 / ((r - l) * ratio)), W = H * ratio;
  el.style.width = `${W}px`;
  el.style.height = `${H}px`;
  el.style.left = `${box.clientWidth / 2 - (l + r) / 2 * W}px`;
  el.style.top = `${box.clientHeight - b * H}px`;
  el.style.transformOrigin = `50% ${b * 100}%`;
  el.style.setProperty('--reflect', `${-2 * (1 - b) * H}px`);
}

function showActor(h) {
  const box = document.getElementById('heroActor'), token = ++actorToken;
  const still = REDUCED_MOTION || gfx === 'off';
  box.parentElement.querySelector('.loading').hidden = false;
  const make = tag => {
    const el = document.createElement(tag);
    el.className = 'actor';
    el.dataset.img = h.img || h.slug;
    return el;
  };
  const ready = el => {
    if (token !== actorToken) { el.remove(); return; }
    box.querySelectorAll('.actor').forEach(o => { if (o !== el) { o.pause?.(); o.removeAttribute('src'); o.remove(); } });
    box.parentElement.querySelector('.loading').hidden = true;
    placeActor();
    el.classList.add('on');
  };
  const showStill = () => {
    if (token !== actorToken) return;
    const img = make('img');
    img.alt = h.name;
    img.onload = () => ready(img);
    img.onerror = () => { img.onerror = () => { box.parentElement.querySelector('.loading').hidden = true; }; img.src = heroCrop(h); };
    box.append(img);
    img.src = heroStill(h);
  };
  if (still) return showStill();
  const v = make('video');
  v.muted = v.loop = v.playsInline = v.autoplay = true;
  v.setAttribute('aria-label', h.name);
  v.onloadeddata = () => { ready(v); v.play().catch(() => {}); };
  v.onerror = () => { if (token === actorToken) { v.remove(); showStill(); } };
  box.append(v);
  v.src = heroVideo(h);
}

function selectSpotlight(slug, celebrate = true) {
  if (!HERO_BY_SLUG[slug] || slug === spotSlug) return;
  spotSlug = slug;
  renderSpotlight();
  if (celebrate && world && !REDUCED_MOTION) world.pulse(TIER_GLOW[HERO_BY_SLUG[slug].tier], window.innerWidth > 900 ? 0.36 : 0, 0.05);
  const btn = document.querySelector('#heroStrip [aria-pressed="true"]'), strip = document.getElementById('heroStrip');
  if (btn) strip.scrollLeft = btn.offsetLeft - strip.clientWidth / 2 + 50;
}

function stepSpotlight(d) {
  const i = HEROES_31.findIndex(h => h.slug === spotSlug);
  selectSpotlight(HEROES_31[(i + d + HEROES_31.length) % HEROES_31.length].slug);
}

let shownActor = '';
function renderSpotlight() {
  if (!spotSlug) spotSlug = HEROES_31[0].slug;
  const h = HERO_BY_SLUG[spotSlug];
  document.getElementById('stage-heroes').dataset.tier = h.tier;
  const round = 'w-12 h-12 rounded-full glass-pill flex items-center justify-center text-white text-lg';
  setHtml('spotCopy', `
    <div class="flex items-center gap-4 mb-3">
      <div class="tier-crest" title="${h.tier}-Tier">${h.tier}</div>
      <div class="stage-sub text-sm text-white/90">
        <div class="font-bold">${h.starter ? t('freeStarter') : '100 Cogs'}</div>
        <div class="text-white/75">${h.roles.join(' • ')}</div>
      </div>
    </div>
    <h2 class="stage-title ${h.name.length > 12 ? 'long' : ''}">${esc(h.name)}</h2>
    <div class="flex flex-wrap gap-2 mt-4">
      <div class="stat glass-bar"><b>${h.winRate.toFixed(1)}%</b><span>${t('statWin', { a: h.avg.toFixed(1) })}</span></div>
      <div class="stat glass-bar"><b>${h.antiques.length} / 26</b><span>${t('statAntiques')}</span></div>
    </div>
    <div class="flex items-center gap-2.5 mt-5">
      <button data-onclick="openHeroDossier('${h.slug}')" data-key="spot-open" class="btn-gold rounded-full px-7 py-3.5 text-sm">${t('openDossier')}</button>
      <button data-onclick="stepSpotlight(-1)" data-key="spot-prev" aria-label="${t('prevHero')}" class="${round}">‹</button>
      <button data-onclick="stepSpotlight(1)" data-key="spot-next" aria-label="${t('nextHero')}" class="${round}">›</button>
    </div>`);
  const strip = document.getElementById('heroStrip');
  if (!strip.children.length) {
    strip.innerHTML = HEROES_31.map(o => `<button class="strip-btn" data-slug="${o.slug}" data-tier="${o.tier}" data-onclick="selectSpotlight('${o.slug}')" aria-label="${esc(o.name)}" title="${esc(o.name)}"><img src="${heroPortrait(o)}" alt="${esc(o.name)}" loading="lazy" data-onerror="onHeroPortraitErr(this)"></button>`).join('');
  }
  strip.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.slug === spotSlug));
  const want = `${spotSlug}|${gfx === 'off'}`;
  if (want !== shownActor && currentModule === 'heroes') { shownActor = want; showActor(h); }
}

// Stage text that depends on saved progress
function renderStages() {
  const n = ANTIQUES_DATA.filter(a => appState.craftedAntiques[a.id]).length, C = 2 * Math.PI * 50;
  setHtml('antiqueRing', `
    <svg class="goal-ring" viewBox="0 0 118 118" role="img" aria-label="${n} / 26">
      <defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd76e"/><stop offset="1" stop-color="#35e6d0"/></linearGradient></defs>
      <circle cx="59" cy="59" r="50" stroke="rgba(255,255,255,.14)"/>
      <circle class="val" cx="59" cy="59" r="50" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - n / 26)}" transform="rotate(-90 59 59)" ${n ? '' : 'style="opacity:0"'}/>
      <text x="59" y="60" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-family="JetBrains Mono, monospace" font-weight="700" font-size="30">${n}</text>
      <text x="59" y="82" text-anchor="middle" fill="rgba(255,255,255,.7)" font-size="11">/ 26</text>
    </svg>`);
  document.getElementById('antiqueGoalText').textContent = n >= ANTIQUE_GOAL ? t('stageAntiquesDone') : t('stageAntiquesLeft', { n: ANTIQUE_GOAL - n });
  setHtml('squadLineup', appState.squad.map((slug, i) => {
    const h = HERO_BY_SLUG[slug];
    return `<button data-onclick="changeSquadSlotHero('${slug}'); scrollToEl('squadPanel')" data-key="line-${i}" data-tier="${h.tier}" class="${slug === editingSquadHero ? 'editing' : ''}"><img loading="lazy" src="${heroCrop(h)}" alt="" data-onerror="onHeroCropErr(this, '${slug}')"><span class="tag">${esc(h.name)}</span></button>`;
  }).join(''));
}

function scrollToEl(id) {
  const top = document.getElementById(id).getBoundingClientRect().top + window.scrollY - 92;
  window.scrollTo({ top, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
}
function applyStaticText() {
  document.documentElement.lang = appState.lang;
  disarmReset();
  document.querySelectorAll('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(node => {
    node.placeholder = t(node.dataset.i18nPh);
    node.setAttribute('aria-label', t(node.dataset.i18nPh));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(node => node.setAttribute('aria-label', t(node.dataset.i18nAria)));
  gfxLabel();
  ['en', 'vi'].forEach(l => {
    const on = appState.lang === l;
    const btn = document.getElementById(`lang-${l}`);
    btn.className = `px-3 py-1 rounded-full text-xs font-bold transition ${on ? 'bg-white text-black shadow' : 'text-slate-300 hover:text-white'}`;
    btn.setAttribute('aria-pressed', on);
  });
}

function setLanguage(lang) {
  appState.lang = lang === 'vi' ? 'vi' : 'en';
  saveAppState();
  applyStaticText();
  renderAllModules();
}

const MODULE_IDS = ['heroes', 'antiques', 'planner', 'bosses'];

function switchModule(modId) {
  hideItemTooltip();
  const moved = modId !== currentModule;
  currentModule = modId;
  if (moved) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (world) world.goTo(modId, REDUCED_MOTION);
    if (world && REDUCED_MOTION) world.frame(4);
  }
  MODULE_IDS.forEach(id => {
    const on = id === modId;
    const btn = document.getElementById(`nav-${id}`);
    document.getElementById(`mod-${id}`).classList.toggle('hidden', !on);
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-selected', on);
    btn.tabIndex = on ? 0 : -1;
  });
  const actor = document.querySelector('#heroActor video');
  if (modId === 'heroes') { renderSpotlight(); placeActor(); actor?.play().catch(() => {}); } else actor?.pause();
  // Leaving mid-drill would otherwise count as a miss.
  if (modId !== 'bosses' && drillRuntime.phase === 'active') resetDrill();
}

// =========================================================================
// 6. MODALS, BACKUP / RESTORE JSON & RESET
// =========================================================================
let modalReturnFocus = null;

function openModal(id) {
  modalReturnFocus = document.activeElement;
  const modal = document.getElementById(id);
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  modal.querySelector('[data-close]').focus();
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal.classList.contains('hidden')) return;
  hideItemTooltip();
  modal.classList.add('hidden');
  document.body.style.overflow = '';
  if (modalReturnFocus && modalReturnFocus.isConnected) modalReturnFocus.focus({ preventScroll: true });
  modalReturnFocus = null;
}

function openModalEl() {
  return document.querySelector('[role="dialog"]:not(.hidden)');
}

function openBackupModal() {
  document.getElementById('backupJsonArea').value = JSON.stringify(appState, null, 2);
  openModal('backupModal');
}

function closeBackupModal() {
  closeModal('backupModal');
}

async function copyBackupJson() {
  const area = document.getElementById('backupJsonArea');
  let ok = false;
  try {
    await navigator.clipboard.writeText(area.value);
    ok = true;
  } catch (e) {
    area.select();
    try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
  }
  notify(t(ok ? 'copied' : 'copyFailed'), ok ? '💾' : '⚠');
}

function downloadBackupJson() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'midway-of-madness-progress.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Validate first, so a bad paste can never replace good progress.
function importBackupJson() {
  let parsed = null;
  try { parsed = JSON.parse(document.getElementById('backupJsonArea').value); } catch (e) { parsed = null; }
  const known = ['craftedAntiques', 'midwayAchievements', 'squadLoadouts', 'strangePts'];
  if (!isObj(parsed) || !known.some(k => isObj(parsed[k]))) {
    notify(t('invalidJson'), '⚠');
    return;
  }
  replaceState(normalizeState(parsed));
  closeBackupModal();
  notify(t('restored'), '✦');
}

function replaceState(next) {
  appState = next;
  editingSquadHero = appState.squad[0];
  resetDrill();
  setLanguage(appState.lang);
}

function disarmReset() {
  clearTimeout(resetArmTimer);
  resetArmTimer = null;
  document.getElementById('resetBtn').textContent = t('resetBtn');
}

// Reset wipes everything, so it takes a second tap within 4 seconds.
function resetAllProgress() {
  if (!resetArmTimer) {
    document.getElementById('resetBtn').textContent = t('resetConfirm');
    resetArmTimer = setTimeout(disarmReset, 4000);
    return;
  }
  disarmReset();
  drillRuntime.streak = 0;
  replaceState(normalizeState({ lang: appState.lang }));
  notify(t('resetDone'), '✦');
}

// =========================================================================
// 7. MODULE 1 RENDERER: 31-HERO ROSTER & DOSSIER MODAL
// =========================================================================
const HERO_FILTERS = [
  { id: 'ALL', color: 'text-white' },
  { id: 'STARTER', color: 'text-emerald-200' },
  { id: 'S', color: 'text-[#f5d061]' },
  { id: 'A', color: 'text-purple-200' },
  { id: 'B', color: 'text-sky-200' },
  { id: 'C', color: 'text-slate-200' },
  { id: 'D', color: 'text-rose-200' }
];

function matchesHeroFilter(h, f) {
  return f === 'ALL' || (f === 'STARTER' ? h.starter : h.tier === f);
}

function setHeroFilter(f) {
  activeHeroFilter = f;
  renderHeroRoster();
}

function renderHeroFilters() {
  setHtml('heroFilters', HERO_FILTERS.map(f => {
    const on = f.id === activeHeroFilter;
    const label = f.id === 'ALL' ? t('filterAll') : f.id === 'STARTER' ? t('filterStarter') : t('filterTier', { t: f.id });
    const n = HEROES_31.filter(h => matchesHeroFilter(h, f.id)).length;
    return `<button data-onclick="setHeroFilter('${f.id}')" data-key="hf-${f.id}" aria-pressed="${on}" class="px-3.5 py-1.5 rounded-full text-xs ${on ? 'font-bold bg-white text-black shadow' : `font-semibold glass-pill ${f.color}`}">${label} (${n})</button>`;
  }).join(''));
}

let dossierSlug = null;

function dossierHtml(h) {
  return `
    <div class="dossier-hero" data-tier="${h.tier}">
      <img loading="lazy" class="bust" src="${heroCrop(h)}" alt="" data-onerror="onHeroCropErr(this, '${h.slug}')" />
      <div class="txt">
        <div class="flex flex-wrap items-center gap-2 mb-2">
          <span class="text-xs font-bold px-3 py-1 rounded-full bg-black/50 text-[#ffdf94] border border-white/25">${h.tier}-Tier</span>
          <span class="text-xs font-bold px-3 py-1 rounded-full bg-black/50 ${h.starter ? 'text-emerald-200' : 'text-purple-200'} border border-white/25">${h.starter ? t('freeStarter') : '100 Cogs'}</span>
        </div>
        <h3 id="dossierTitle" class="font-display text-3xl sm:text-4xl font-extrabold text-white leading-none">${esc(h.name)}</h3>
        <div class="text-sm text-white/85 mt-2">${h.roles.join(' • ')}</div>
        <div class="text-sm text-teal-200 mt-0.5">${t('winRateAvg', { w: h.winRate.toFixed(1), a: h.avg.toFixed(1) })}</div>
      </div>
      <button data-onclick="closeHeroDossier()" data-close aria-label="${t('closeLabel')}" class="absolute top-4 right-4 w-10 h-10 rounded-full glass-pill bg-black/40 text-white flex items-center justify-center">✕</button>
    </div>

    <div class="space-y-4 text-sm">
      <div class="p-3.5 rounded-2xl glass-subcard">
        <div class="font-bold text-[#f5d061] mb-1">${t('notesTitle')}</div>
        <p class="text-slate-100 leading-relaxed">${esc(appState.lang === 'vi' ? h.tipVi : h.tipEn)}</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="p-3.5 rounded-2xl glass-subcard border-teal-300/30">
          <div class="font-bold text-teal-200 mb-1">${t('souvenirTitle')}</div>
          <div class="text-slate-100"><span class="text-slate-400">${t('souvenirStart')}</span> ${esc(h.souvenirs.join(', '))}</div>
          <div class="text-slate-100 mt-0.5"><span class="text-slate-400">${t('souvenirLater')}</span> ${esc(h.laterSouvenirs.join(', '))}</div>
        </div>
        <div class="p-3.5 rounded-2xl glass-subcard border-amber-300/30">
          <div class="font-bold text-[#f5d061] mb-1">${t(h.skillOrder ? 'skillOrderTitle' : 'keySkillsTitle')}</div>
          <div class="text-slate-100">${esc(h.skills.join(h.skillOrder ? ' → ' : ', '))}</div>
        </div>
      </div>

      <div class="p-3.5 rounded-2xl glass-subcard border-white/20">
        <div class="font-bold text-[#f5d061] mb-2">${t('poolTitle', { h: esc(h.name), n: h.antiques.length })}</div>
        <div class="flex flex-wrap gap-2">
          ${h.antiques.map(a => `
            <span tabindex="0" ${tooltipAttrs(a.id)} class="cursor-help px-3 py-1 rounded-full glass-pill text-amber-100 flex items-center gap-1.5">
              <img loading="lazy" src="${itemIcon(a.id)}" alt="" data-onerror="onItemIconErr(this)" class="w-5 h-4 rounded object-cover" />
              <span>${esc(a.name)}</span>
            </span>`).join('')}
        </div>
      </div>

      <div class="p-3.5 rounded-2xl glass-subcard">
        <div class="font-bold text-white mb-2">${t('buildTitle')}</div>
        <div class="flex flex-wrap gap-2.5">
          ${h.items.map(id => `
            <div tabindex="0" ${tooltipAttrs(id)} class="w-16 rounded-xl overflow-hidden item-slot cursor-help">
              <img loading="lazy" src="${itemIcon(id)}" alt="${esc(itemName(id))}" data-onerror="onItemIconErr(this)" class="w-full h-full object-cover" />
            </div>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function openHeroDossier(slug) {
  const h = HERO_BY_SLUG[slug];
  if (!h) return;
  dossierSlug = slug;
  const box = document.getElementById('heroDossierContent');
  box.innerHTML = dossierHtml(h);
  openModal('heroDossierModal');
  box.scrollTop = 0;
}

function closeHeroDossier() {
  dossierSlug = null;
  closeModal('heroDossierModal');
}

function emptyState(key) {
  return `<div class="col-span-full rounded-2xl glass-subcard p-6 text-center text-sm text-slate-300">${t(key)}</div>`;
}

function searchText(id) {
  return document.getElementById(id).value.trim().toLowerCase();
}

function renderHeroRoster() {
  const q = searchText('heroSearchInput');
  const list = HEROES_31.filter(h => matchesHeroFilter(h, activeHeroFilter) &&
    `${h.name} ${h.roles.join(' ')} ${h.antiques.map(a => a.name).join(' ')}`.toLowerCase().includes(q));

  renderHeroFilters();
  setHtml('heroRosterGrid', list.map(h => `
    <div role="button" tabindex="0" data-key="hero-${h.slug}" data-tier="${h.tier}" data-onclick="openHeroDossier('${h.slug}')" class="cursor-pointer glass-3d-card hero-card flex flex-col">
      <div class="frame"></div>
      <div class="art" data-loop="${h.img || h.slug}"><img src="${heroCrop(h)}" alt="${esc(h.name)}" loading="lazy" data-onerror="onHeroCropErr(this, '${h.slug}')" /></div>
      <div class="plate px-5 pb-4 -mt-5 flex-1 flex flex-col">
        <div class="flex items-center gap-2">
          <span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full text-black" style="background: var(--tier)">${h.tier}-Tier</span>
          <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-black/60 ${h.starter ? 'text-emerald-200' : 'text-white/85'}">${h.starter ? t('starter') : '100 Cogs'}</span>
        </div>
        <h3 class="font-display font-extrabold text-white text-xl leading-tight mt-2">${esc(h.name)}</h3>
        <div class="text-xs mt-1" style="color: color-mix(in srgb, var(--tier) 60%, #fff)">${h.roles.join(' • ')}</div>
        <p class="text-[13px] text-slate-200/90 leading-relaxed line-clamp-3 mt-2.5 mb-3">${esc(appState.lang === 'vi' ? h.tipVi : h.tipEn)}</p>
        <div class="mt-auto pt-3 border-t border-white/15 text-xs text-slate-200">${t('winRate', { w: h.winRate.toFixed(1) })} • ${t('antiquesCount', { n: h.antiques.length })}</div>
      </div>
    </div>
  `).join('') || emptyState('noHeroes'));
  bindCardLoops();
  attach3DCardTilt();
}

// =========================================================================
// 8. MODULE 2 RENDERER: 26-ANTIQUE MATRIX, ROUTE & ACHIEVEMENTS
// =========================================================================
function toggleAntiqueCrafted(id) {
  if (appState.craftedAntiques[id]) delete appState.craftedAntiques[id];
  else appState.craftedAntiques[id] = true;
  saveAppState();
  renderAntiquesGrid();
}

function toggleMidwayMilestone(id) {
  if (appState.midwayAchievements[id]) delete appState.midwayAchievements[id];
  else appState.midwayAchievements[id] = true;
  saveAppState();
  renderMilestones();
}

function renderMilestones() {
  setHtml('midwayMilestonesList', MIDWAY_ACHIEVEMENTS.map(m => {
    const ok = !!appState.midwayAchievements[m.id];
    return `
      <div role="checkbox" aria-checked="${ok}" tabindex="0" data-key="ms-${m.id}" data-onclick="toggleMidwayMilestone('${m.id}')" class="cursor-pointer rounded-2xl p-2.5 flex items-center justify-between gap-2 border transition ${ok ? 'bg-teal-400/20 border-teal-300/55 shadow-lg' : 'glass-subcard hover:border-white/30'}">
        <div>
          <div class="text-xs font-bold text-white">${m.name}</div>
          <div class="text-[11px] text-slate-200/85">${loc(m)}</div>
          <div class="text-[11px] text-[#f5d061]">${m.reward}</div>
        </div>
        <span class="text-xs font-bold ${ok ? 'text-teal-200' : 'text-slate-400'}">${ok ? '✓' : '○'}</span>
      </div>
    `;
  }).join(''));
}

function renderAntiquesGrid() {
  const isCrafted = id => !!appState.craftedAntiques[id];
  const count = ANTIQUES_DATA.filter(a => isCrafted(a.id)).length;
  document.getElementById('antiqueCraftedCountBadge').textContent = t(count >= ANTIQUE_GOAL ? 'craftedBadgeDone' : 'craftedBadge', { n: count });

  setHtml('antiqueRoute', ANTIQUE_ROUTE.map(r => `
    <div class="p-3 rounded-2xl glass-subcard">
      <div class="font-bold ${r.color}">${HERO_BY_SLUG[r.hero].name} (${r.ids.filter(isCrafted).length} / ${r.ids.length})</div>
      <div class="flex flex-wrap gap-1 mt-1.5">
        ${r.ids.map(id => `<button data-onclick="toggleAntiqueCrafted('${id}')" data-key="rt-${id}" aria-pressed="${isCrafted(id)}" ${tooltipAttrs(id)} class="px-2 py-0.5 rounded-full text-[11px] text-left border ${isCrafted(id) ? 'bg-emerald-400/20 text-emerald-200 border-emerald-300/40' : 'bg-white/10 text-slate-200 border-white/15'}">${isCrafted(id) ? '✓ ' : ''}${esc(itemName(id))}</button>`).join('')}
      </div>
    </div>
  `).join(''));

  renderStages();
  const q = searchText('antiqueSearchInput');
  const filtered = ANTIQUES_DATA.filter(a =>
    `${a.name} ${a.heroes.map(s => HERO_BY_SLUG[s].name).join(' ')} ${a.en} ${a.vi}`.toLowerCase().includes(q));

  setHtml('antiquesGrid', filtered.map(a => {
    const crafted = isCrafted(a.id);
    const pill = name => `<span class="px-2 py-0.5 rounded-full bg-white/10 text-[11px] text-amber-100 border border-white/15">${esc(name)}</span>`;
    return `
      <div role="checkbox" aria-checked="${crafted}" tabindex="0" data-key="aq-${a.id}" data-onclick="toggleAntiqueCrafted('${a.id}')" class="cursor-pointer solid-card glass-3d-card rounded-3xl p-5 flex flex-col justify-between ${crafted ? 'done' : ''}">
        <div>
          <div class="flex items-start gap-3 mb-2.5">
            <div class="w-[84px] h-[61px] rounded-xl item-slot overflow-hidden shrink-0">
              <img src="${itemIcon(a.id)}" alt="${esc(a.name)}" loading="lazy" data-onerror="onItemIconErr(this)" class="w-full h-full object-cover" />
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between gap-1">
                <h4 class="font-bold text-[15px] leading-tight text-white">${esc(a.name)}</h4>
                ${crafted ? `<span class="text-xs font-bold whitespace-nowrap text-emerald-300">${t('craftedMark')}</span>` : '<span class="w-5 h-5 shrink-0 rounded-full border-2 border-white/35"></span>'}
              </div>
              <div class="flex items-center gap-3 mt-1 text-xs font-mono">
                <span class="text-[#f5d061]">${a.cost.toLocaleString('en-US')}g</span>
                <span class="text-teal-300">${t('augSlots', { n: a.slots })}</span>
              </div>
            </div>
          </div>
          <p class="text-[13px] leading-relaxed text-slate-200/90 mb-3">${esc(loc(a))}</p>
        </div>

        <div class="pt-2.5 border-t border-white/10">
          <div class="text-xs text-slate-300 mb-1.5">${t('heroPool', { n: a.heroes.length })}</div>
          <div class="flex flex-wrap gap-1.5">
            ${a.everyHero ? pill(t('everyHero')) : a.heroes.map(s => pill(HERO_BY_SLUG[s].name)).join('')}
          </div>
        </div>
      </div>
    `;
  }).join('') || emptyState('noAntiques'));
  attach3DCardTilt();
}

// =========================================================================
// 9. MODULE 3 RENDERER: 4-HERO SQUAD DRAFT & STRANGE EXCHANGE COGS
// =========================================================================
function ensureLoadout(slug) {
  if (!appState.squadLoadouts[slug]) appState.squadLoadouts[slug] = [...HERO_BY_SLUG[slug].items];
  return appState.squadLoadouts[slug];
}

function loadMetaComp(type) {
  appState.squad = [...SQUAD_PRESETS[type]];
  appState.squad.forEach(ensureLoadout);
  editingSquadHero = appState.squad[0];
  saveAppState();
  renderPlanner();
}

function changeSquadSlotHero(slug) {
  editingSquadHero = slug;
  renderPlanner();
}

// Picking a hero who is already drafted swaps the two slots, so a squad never holds duplicates.
function updateSquadPosition(slotIdx, slug) {
  const other = appState.squad.indexOf(slug);
  if (other !== -1 && other !== slotIdx) {
    appState.squad[other] = appState.squad[slotIdx];
    notify(t('swapped'), '⇄');
  }
  appState.squad[slotIdx] = slug;
  editingSquadHero = slug;
  ensureLoadout(slug);
  saveAppState();
  renderPlanner();
}

function equipToActiveSquadHero(id) {
  const list = ensureLoadout(editingSquadHero);
  if (list.length >= 6) {
    notify(t('slotsFull'), '⚠');
    return;
  }
  list.push(id);
  saveAppState();
  renderLoadout();
}

function removeSquadHeroSlot(idx) {
  ensureLoadout(editingSquadHero).splice(idx, 1);
  saveAppState();
  renderLoadout();
}

function renderPlanner() {
  setHtml('squadDraftSlots', appState.squad.map((slug, idx) => {
    const h = HERO_BY_SLUG[slug];
    return `
      <div data-onclick="changeSquadSlotHero('${slug}')" class="cursor-pointer rounded-2xl solid-card glass-3d-card ${editingSquadHero === slug ? 'border-[#f5d061] ring-2 ring-[#f5d061]/45' : ''} p-2.5 flex flex-col justify-between">
        <div class="w-full aspect-[16/9] rounded-xl overflow-hidden mb-2 bg-black/40 border border-white/15">
          <img loading="lazy" src="${heroPortrait(h)}" alt="${esc(h.name)}" data-onerror="onHeroPortraitErr(this)" class="w-full h-full object-cover" />
        </div>
        <select data-key="sq-${idx}" aria-label="${t('slotLabel', { n: idx + 1 })}" data-onchange="updateSquadPosition(${idx}, this.value)" data-onclick="event.stopPropagation()" class="w-full bg-[#14111f] border border-white/20 rounded-xl px-2 py-1 text-xs font-bold text-white focus:outline-none focus:border-white/60">
          ${HEROES_31.map(o => `<option value="${o.slug}" ${o.slug === slug ? 'selected' : ''}>${esc(o.name)}</option>`).join('')}
        </select>
        <div class="text-[11px] font-mono text-[#f5d061] mt-1">${h.tier}-Tier • ${h.roles[0]}</div>
      </div>
    `;
  }).join(''));

  renderStages();
  const roles = [['Boss Killer', 'roleBoss'], ['Waveclear', 'roleWave'], ['Tank / Aura', 'roleTank'], ['Support / Control', 'roleSupp']]
    .map(([role, key]) => ({ key, n: appState.squad.filter(s => HERO_BY_SLUG[s].roles.includes(role)).length }));
  const missing = roles.filter(r => !r.n);

  setHtml('squadRoleBars', roles.map(r => `
    <div class="p-2 rounded-xl bg-white/[0.06] border border-white/10 flex justify-between"><span>${t(r.key)}</span><span class="font-mono font-bold ${r.n ? 'text-emerald-300' : 'text-rose-300'}">${r.n}</span></div>
  `).join(''));
  const badge = document.getElementById('squadGradeBadge');
  badge.textContent = t('rolesCovered', { n: 4 - missing.length });
  badge.className = `text-xs font-bold px-2.5 py-0.5 rounded-full ${missing.length ? 'bg-amber-400/20 text-amber-200' : 'bg-emerald-400/20 text-emerald-200'}`;
  document.getElementById('squadTipText').textContent = missing.length ? t('tipMissing', { r: missing.map(r => t(r.key)).join(', ') }) : t('tipFull');

  renderLoadout();
}

function renderLoadout() {
  hideItemTooltip();
  const hero = HERO_BY_SLUG[editingSquadHero];
  const equipped = ensureLoadout(editingSquadHero);
  document.getElementById('editingHeroTitle').textContent = hero.name;
  setHtml('squadHeroSelector', appState.squad.map(s => `<option value="${s}" ${s === editingSquadHero ? 'selected' : ''}>${esc(HERO_BY_SLUG[s].name)}</option>`).join(''));

  setHtml('activeSixSlots', Array.from({ length: 6 }, (_, i) => {
    const id = equipped[i];
    if (!id) return `<div class="item-slot rounded-xl flex items-center justify-center text-[11px] font-mono text-slate-400">${t('slotLabel', { n: i + 1 })}</div>`;
    return `
      <button data-onclick="removeSquadHeroSlot(${i})" data-key="slot-${i}" ${tooltipAttrs(id)} class="item-slot rounded-xl overflow-hidden relative group">
        <img loading="lazy" src="${itemIcon(id)}" alt="${esc(itemName(id))}" data-onerror="onItemIconErr(this)" class="w-full h-full object-cover" />
        <span class="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 flex items-center justify-center text-sm font-bold text-rose-300">✕</span>
      </button>
    `;
  }).join(''));

  setHtml('quickEquipPalette', hero.antiques.map(a => a.id).concat(PALETTE_ITEMS).map(id => `
    <button data-onclick="equipToActiveSquadHero('${id}')" data-key="pal-${id}" ${tooltipAttrs(id)} class="item-slot rounded-xl overflow-hidden ${ANTIQUE_BY_ID[id] ? 'ring-1 ring-[#f5d061]/50' : ''}">
      <img loading="lazy" src="${itemIcon(id)}" alt="${esc(itemName(id))}" data-onerror="onItemIconErr(this)" class="w-full h-full object-cover" />
    </button>
  `).join(''));
}

// Cogs needed to own P points in total: the sum of 20 + 2p for p = 0..P-1.
function cogsForPoints(points) {
  return points * (19 + points);
}

function adjustStrangePath(pathId, delta) {
  const path = STRANGE_PATHS.find(p => p.id === pathId);
  const node = path.steps.indexOf(appState.strangePts[pathId]) + delta;
  if (node < 0 || node >= path.steps.length) return;
  appState.strangePts[pathId] = path.steps[node];
  saveAppState();
  renderStrangeExchange();
}

function applyStrangePreset(preset) {
  STRANGE_PATHS.forEach(p => { appState.strangePts[p.id] = STRANGE_PRESETS[preset][p.id] || 0; });
  saveAppState();
  renderStrangeExchange();
}

function renderStrangeExchange() {
  const fmt = n => n.toLocaleString(appState.lang === 'vi' ? 'vi-VN' : 'en-US');
  const total = STRANGE_PATHS.reduce((s, p) => s + appState.strangePts[p.id], 0);
  const spent = cogsForPoints(total);

  document.getElementById('cogsTotalPts').textContent = `${total} / ${MAX_POINTS}`;
  document.getElementById('cogsTotalSpent').textContent = `${fmt(spent)} Cogs`;
  document.getElementById('cogsNextCost').textContent = total >= MAX_POINTS ? t('maxed') : `${20 + 2 * total} Cogs`;

  setHtml('strangePathsGrid', STRANGE_PATHS.map(p => {
    const pts = appState.strangePts[p.id];
    const owned = p.steps.indexOf(pts);
    const next = p.nodes[owned];
    const btn = 'w-8 h-8 rounded-full glass-pill font-bold flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none';
    return `
      <div class="rounded-2xl solid-card glass-3d-card p-4 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-1">
            <h4 class="font-display font-bold text-sm text-white">${p.name}</h4>
            <span class="text-[11px] font-mono text-[#f5d061]">${t('nodesCount', { a: owned, b: p.nodes.length })}</span>
          </div>
          <p class="text-xs text-slate-300 mb-2">${loc(p)}</p>
          <ol class="space-y-1 mb-3">
            ${p.nodes.map((n, i) => `
              <li class="flex justify-between gap-2 text-xs leading-snug ${i < owned ? 'text-teal-200' : i === owned ? 'text-white' : 'text-slate-400'}">
                <span>${i < owned ? '✓' : i === owned ? '›' : '·'} ${appState.lang === 'vi' ? n[2] : n[1]}</span>
                <span class="font-mono shrink-0">${n[0]}</span>
              </li>`).join('')}
          </ol>
        </div>
        <div>
          <div class="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-2">
            <div class="h-full bg-gradient-to-r from-[#f5d061] to-[#2dd4bf]" style="width: ${Math.round((pts / p.maxPts) * 100)}%"></div>
          </div>
          <div class="text-[11px] font-mono text-slate-300 text-center mb-2">${next ? t('nextNode', { p: next[0], c: fmt(cogsForPoints(total + next[0]) - spent) }) : t('pathMaxed')}</div>
          <div class="flex items-center justify-between">
            <button data-onclick="adjustStrangePath('${p.id}', -1)" data-key="sp-minus-${p.id}" aria-label="${p.name}: ${t('removeNode')}" ${owned ? '' : 'disabled'} class="${btn} text-white">−</button>
            <span class="font-mono text-xs font-bold text-[#f5d061]">${t('ptsCount', { a: pts, b: p.maxPts })}</span>
            <button data-onclick="adjustStrangePath('${p.id}', 1)" data-key="sp-plus-${p.id}" aria-label="${p.name}: ${t('addNode')}" ${next ? '' : 'disabled'} class="${btn} text-[#f5d061]">+</button>
          </div>
        </div>
      </div>
    `;
  }).join(''));
  attach3DCardTilt();
}

// =========================================================================
// 10. MODULE 4 RENDERER: ASCENSION TABLE, ABILITIES & REACTION DRILL
// =========================================================================
const DRILL_LIMIT_MS = 4000;

function renderBosses() {
  setHtml('ascensionBody', ASCENSION_TIERS.map(a => `
    <tr class="${a.endless ? 'bg-[#b91c1c]/15' : ''}">
      <td class="py-2.5 px-3 font-bold whitespace-nowrap ${a.color}">${a.name}</td>
      <td class="py-2.5 px-3 font-mono whitespace-nowrap">+${a.hp}% HP / +${a.dmg}% DMG${a.endless ? ' ↑' : ''}</td>
      <td class="py-2.5 px-3 font-mono">${a.life}g</td>
      <td class="py-2.5 px-3 font-mono">${a.roll}%</td>
      <td class="py-2.5 px-3 font-mono whitespace-nowrap">${a.cogs}</td>
      <td class="py-2.5 px-3 min-w-[240px]">${loc(a)}</td>
    </tr>
  `).join(''));

  setHtml('abilityList', COGLIACCI_ABILITIES.map(a => `
    <div class="p-3 rounded-2xl glass-subcard">
      <div class="flex flex-wrap items-center justify-between gap-x-2">
        <span class="font-bold text-xs text-white">${a.name}</span>
        <span class="text-[11px] font-mono text-rose-200">${a.dmg}</span>
      </div>
      <p class="text-[13px] text-slate-200/90 mt-1 leading-relaxed">${loc(a)}</p>
    </div>
  `).join(''));

  renderDrill();
}

// The whole drill panel is drawn from drillRuntime, so a language switch never wipes a live prompt.
function renderDrill() {
  const { phase, scenario, streak, ms } = drillRuntime;
  const vi = appState.lang === 'vi';
  const live = phase === 'active';
  const title = document.getElementById('drillTitle');
  const tone = { ready: 'text-white', active: 'text-rose-400', win: 'text-emerald-400', lose: 'text-rose-400', timeout: 'text-rose-400' }[phase];

  title.className = `font-display font-bold text-base ${tone}`;
  title.textContent = live ? scenario.step : t({ ready: 'drillReadyTitle', win: 'drillWin', lose: 'drillLose', timeout: 'drillTimeout' }[phase], { ms });

  let desc = t('drillReadyDesc');
  if (live) desc = vi ? scenario.promptVi : scenario.promptEn;
  else if (phase !== 'ready') {
    const note = vi ? scenario.noteVi : scenario.noteEn;
    desc = phase === 'win' ? note : `${t('drillAnswer', { a: t(DRILL_ANSWERS[scenario.correct]) })}. ${note}`;
  }
  document.getElementById('drillDesc').textContent = desc;
  document.getElementById('drillBarWrap').classList.toggle('hidden', !live);

  setHtml('drillButtons', Object.entries(DRILL_ANSWERS).map(([ans, key], i) => `
    <button data-onclick="submitDrillAnswer('${ans}')" data-key="dr-${ans}" ${live ? '' : 'disabled'} class="p-2.5 rounded-2xl glass-pill text-xs font-semibold ${['text-emerald-200', 'text-teal-200', 'text-rose-200', 'text-[#f5d061]'][i]} ${live ? '' : 'opacity-50 cursor-not-allowed'}">${t(key)}</button>
  `).join(''));
  document.getElementById('drillStartBtn').textContent = t(phase === 'ready' ? 'startDrillBtn' : 'nextDrillBtn');
  document.getElementById('drillScoreBadge').textContent = t('drillStats', { s: streak, b: appState.bestDrillMs ? `${appState.bestDrillMs}ms` : '--' });
}

function startCogliacciDrill() {
  if (drillRuntime.phase === 'active') return;
  const pool = COGLIACCI_SCENARIOS.filter(s => s !== drillRuntime.scenario);
  drillRuntime.scenario = pool[Math.floor(Math.random() * pool.length)];
  drillRuntime.phase = 'active';
  renderDrill();

  const bar = document.getElementById('drillBar');
  bar.style.transition = 'none';
  bar.style.width = '100%';
  bar.getBoundingClientRect(); // restart the countdown animation from full
  bar.style.transition = `width ${DRILL_LIMIT_MS}ms linear`;
  bar.style.width = '0%';

  drillRuntime.startTime = performance.now();
  clearTimeout(drillRuntime.timer);
  drillRuntime.timer = setTimeout(() => endCogliacciDrill('timeout', DRILL_LIMIT_MS), DRILL_LIMIT_MS);
}

function submitDrillAnswer(ans) {
  if (drillRuntime.phase !== 'active') return;
  const ms = Math.round(performance.now() - drillRuntime.startTime);
  endCogliacciDrill(ans === drillRuntime.scenario.correct ? 'win' : 'lose', ms);
}

function endCogliacciDrill(result, ms) {
  clearTimeout(drillRuntime.timer);
  drillRuntime.phase = result;
  drillRuntime.ms = ms;
  drillRuntime.streak = result === 'win' ? drillRuntime.streak + 1 : 0;
  if (result === 'win' && (!appState.bestDrillMs || ms < appState.bestDrillMs)) {
    appState.bestDrillMs = ms;
    saveAppState();
  }
  renderDrill();
  document.getElementById('drillStartBtn').focus({ preventScroll: true });
}

function resetDrill() {
  clearTimeout(drillRuntime.timer);
  drillRuntime.phase = 'ready';
  drillRuntime.scenario = null;
  renderDrill();
}

// =========================================================================
// 11. INITIALIZATION
// =========================================================================
function renderAllModules() {
  hideItemTooltip();
  renderSpotlight();
  renderHeroRoster();
  renderMilestones();
  renderAntiquesGrid();
  renderPlanner();
  renderStrangeExchange();
  renderBosses();
  if (dossierSlug) document.getElementById('heroDossierContent').innerHTML = dossierHtml(HERO_BY_SLUG[dossierSlug]);
}

function initKeyboardAndModals() {
  document.addEventListener('keydown', e => {
    const modal = openModalEl();
    if (e.key === 'Escape' && modal) {
      modal.id === 'backupModal' ? closeBackupModal() : closeHeroDossier();
      return;
    }
    // Keep Tab inside an open dialog.
    if (e.key === 'Tab' && modal) {
      const items = [...modal.querySelectorAll('button, textarea, [tabindex="0"]')];
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      return;
    }
    // Enter / Space on clickable cards.
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('div[role="button"], div[role="checkbox"]')) {
      e.preventDefault();
      e.target.click();
      return;
    }
    // Arrow keys between tabs.
    if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && e.target.matches('[role="tab"]')) {
      const i = MODULE_IDS.findIndex(id => e.target.id === `nav-${id}`);
      const next = MODULE_IDS[(i + (e.key === 'ArrowRight' ? 1 : 3)) % 4];
      switchModule(next);
      document.getElementById(`nav-${next}`).focus();
    }
  });

  // A click on the dark backdrop closes the dialog.
  document.getElementById('backupModal').addEventListener('mousedown', e => { if (e.target === e.currentTarget) closeBackupModal(); });
  document.getElementById('heroDossierModal').addEventListener('mousedown', e => { if (e.target === e.currentTarget) closeHeroDossier(); });
}

// Runs straight away: the page above is ready, and the card animations below may still be downloading
(() => {
  initKeyboardAndModals();
  applyStaticText();
  renderAllModules();
  initSpatialEffects();
})();
