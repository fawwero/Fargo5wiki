// Complete Chronological Boss Checklist (STRICTLY 1 boss / mini-boss = 1 stage)
// Every boss includes wikiSite, exact page slug, and real MediaWiki sprite filename.

window.FARGO5_TIERS = {
  early: {
    weapons: {
      summoner: ["wulfrum_controller", "flinx_staff", "snapthorn"],
      melee: ["starfury", "blade_of_grass"],
      ranged: ["barinade", "minishark"],
      mage: ["diamond_staff", "space_gun"],
      rogue: ["crystalline", "wulfrum_knife"],
      thrower: ["crystalline", "wulfrum_knife"]
    },
    armor: {
      summoner: "flinx_coat", melee: "molten_armor", ranged: "necro_armor",
      mage: "meteor_armor", rogue: "statigel_armor", thrower: "statigel_armor"
    },
    accessories: ["shield_of_cthulhu", "wood_enchant", "iron_enchant", "tin_enchant", "mutants_gift", "worm_scarf", "brain_of_confusion"],
    masochistSlot: "maso_slot_item",
    potions: ["combo_alchemist", "summoning_potion", "endurance_potion", "lifeforce_potion"]
  },
  mid_pre: {
    weapons: {
      summoner: ["imp_staff", "snapthorn", "spinal_tap"],
      melee: ["blade_of_grass", "volcano", "starfury"],
      ranged: ["bees_knees", "minishark"],
      mage: ["space_gun", "demon_scythe"],
      rogue: ["crystalline", "lionfish"],
      thrower: ["tracking_disk", "crystalline"]
    },
    armor: {
      summoner: "bee_armor", melee: "molten_armor", ranged: "necro_armor",
      mage: "meteor_armor", rogue: "statigel_armor", thrower: "statigel_armor"
    },
    accessories: ["shield_of_cthulhu", "worm_scarf", "brain_of_confusion", "pygmy_necklace", "bee_enchant", "obsidian_enchant", "iron_enchant"],
    masochistSlot: "maso_slot_item",
    potions: ["combo_alchemist", "summoning_potion", "endurance_potion", "lifeforce_potion", "rage_wrath_potions"]
  },
  late_pre: {
    weapons: {
      summoner: ["herring_staff", "spinal_tap", "imp_staff"],
      melee: ["nights_edge", "volcano"],
      ranged: ["star_cannon", "bees_knees"],
      mage: ["demon_scythe", "space_gun"],
      rogue: ["lionfish", "tracking_disk"],
      thrower: ["lionfish", "tracking_disk"]
    },
    armor: {
      summoner: "obsidian_armor", melee: "molten_armor", ranged: "necro_armor",
      mage: "statigel_armor", rogue: "statigel_armor", thrower: "statigel_armor"
    },
    accessories: ["shield_of_cthulhu", "worm_scarf", "brain_of_confusion", "pygmy_necklace", "obsidian_enchant", "bee_enchant", "mutants_gift"],
    masochistSlot: "maso_slot_item",
    potions: ["combo_alchemist", "summoning_potion", "endurance_potion", "lifeforce_potion", "rage_wrath_potions"]
  },
  early_hm: {
    weapons: {
      summoner: ["sanguine_staff", "blade_staff", "cool_whip", "firecracker"],
      melee: ["nights_edge", "volcano"],
      ranged: ["onyx_blaster", "daedalus_stormbow"],
      mage: ["sky_fracture", "golden_shower"],
      rogue: ["kelvin_catalyst", "lionfish"],
      thrower: ["kelvin_catalyst", "tracking_disk"]
    },
    armor: {
      summoner: "spider_armor", melee: "statigel_armor", ranged: "statigel_armor",
      mage: "statigel_armor", rogue: "statigel_armor", thrower: "statigel_armor"
    },
    accessories: ["shield_of_cthulhu", "worm_scarf", "brain_of_confusion", "summoner_emblem", "pygmy_necklace", "bee_enchant", "obsidian_enchant"],
    masochistSlot: "maso_slot_item",
    potions: ["combo_alchemist", "summoning_potion", "endurance_potion", "lifeforce_potion", "rage_wrath_potions"]
  },
  mid_hm: {
    weapons: {
      summoner: ["sanguine_staff", "blade_staff", "durendal", "cool_whip"],
      melee: ["nights_edge", "volcano"],
      ranged: ["megashark", "daedalus_stormbow"],
      mage: ["sky_fracture", "golden_shower"],
      rogue: ["kelvin_catalyst"],
      thrower: ["kelvin_catalyst", "tracking_disk"]
    },
    armor: {
      summoner: "hallowed_armor", melee: "hallowed_armor", ranged: "hallowed_armor",
      mage: "hallowed_armor", rogue: "hallowed_armor", thrower: "hallowed_armor"
    },
    accessories: ["shield_of_cthulhu", "worm_scarf", "brain_of_confusion", "summoner_emblem", "pygmy_necklace", "force_of_nature", "mutants_gift"],
    masochistSlot: "maso_slot_item",
    potions: ["combo_alchemist", "summoning_potion", "endurance_potion", "lifeforce_potion", "rage_wrath_potions"]
  },
  late_hm: {
    weapons: {
      summoner: ["terraprisma", "kaleidoscope", "durendal"],
      melee: ["styx_gazer", "nights_edge"],
      ranged: ["megashark", "daedalus_stormbow"],
      mage: ["last_prism", "golden_shower"],
      rogue: ["kelvin_catalyst"],
      thrower: ["kelvin_catalyst"]
    },
    armor: {
      summoner: "spooky_armor", melee: "hallowed_armor", ranged: "hallowed_armor",
      mage: "hallowed_armor", rogue: "hallowed_armor", thrower: "hallowed_armor"
    },
    accessories: ["shield_of_cthulhu", "worm_scarf", "papyrus_scarab", "summoner_emblem", "pygmy_necklace", "force_of_nature", "mutants_gift"],
    masochistSlot: "maso_slot_item",
    potions: ["combo_alchemist", "summoning_potion", "endurance_potion", "lifeforce_potion", "rage_wrath_potions"]
  },
  post_ml: {
    weapons: {
      summoner: ["cosmic_immaterializer", "terraprisma", "kaleidoscope"],
      melee: ["styx_gazer"],
      ranged: ["megashark"],
      mage: ["last_prism"],
      rogue: ["kelvin_catalyst"],
      thrower: ["kelvin_catalyst"]
    },
    armor: {
      summoner: "stardust_armor", melee: "hallowed_armor", ranged: "hallowed_armor",
      mage: "hallowed_armor", rogue: "hallowed_armor", thrower: "hallowed_armor"
    },
    accessories: ["the_sponge", "worm_scarf", "papyrus_scarab", "summoner_emblem", "force_of_nature", "mutants_gift", "obsidian_enchant"],
    masochistSlot: "maso_slot_item",
    potions: ["combo_alchemist", "summoning_potion", "endurance_potion", "lifeforce_potion", "rage_wrath_potions"]
  },
  endgame: {
    weapons: {
      summoner: ["cosmic_immaterializer", "kaleidoscope"],
      melee: ["styx_gazer"],
      ranged: ["megashark"],
      mage: ["last_prism"],
      rogue: ["kelvin_catalyst"],
      thrower: ["kelvin_catalyst"]
    },
    armor: {
      summoner: "auric_tesla_armor", melee: "auric_tesla_armor", ranged: "auric_tesla_armor",
      mage: "auric_tesla_armor", rogue: "auric_tesla_armor", thrower: "auric_tesla_armor"
    },
    accessories: ["soul_of_eternity", "the_sponge", "force_of_nature", "papyrus_scarab", "summoner_emblem", "worm_scarf", "mutants_gift"],
    masochistSlot: "maso_slot_item",
    potions: ["combo_alchemist", "summoning_potion", "endurance_potion", "lifeforce_potion", "rage_wrath_potions"]
  }
};

window.FARGO5_BOSSES = [
  // ===== PRE-HARDMODE (17 stages) =====
  { id: "giant-clam-pre", name: "Гигантский моллюск", era: "pre-hm", mod: "Calamity Mod", isMini: true, biome: "Затерянное море", summon: "Естественный спавн", tier: "early", wikiSite: "calamity", slug: "Giant_Clam", img: "Giant_Clam.png", tips: ["Не попадайте под вертикальный прыжок — огромный контактный урон.", "Открывает ранний лут Затерянного моря."] },
  { id: "trojan-squirrel", name: "Троянская белка", era: "pre-hm", mod: "Fargo's Souls", isMini: false, biome: "Лес", summon: "Squirrel Coat of Arms", tier: "early", wikiSite: "fargo", slug: "Trojan_Squirrel", img: "Trojan_Squirrel.png", tips: ["Первый босс Fargo's Souls 2.0. Разрушайте части конструкции, уворачиваясь от снежков.", "После победы поселяется торговец Белка."] },
  { id: "king-slime", name: "Король слизней", era: "pre-hm", mod: "Terraria", isMini: false, biome: "Поверхность", summon: "Корона слизня", tier: "early", wikiSite: "terraria", slug: "King_Slime", img: "King_Slime.png", tips: ["В Вечности 2.0 и Вечности–Мести переработан: парящий кристалл и телепорты.", "Держите вертикальную дистанцию."] },
  { id: "desert-scourge", name: "Пустынный бич", era: "pre-hm", mod: "Calamity Mod", isMini: false, biome: "Пустыня", summon: "Пустынный медальон", tier: "early", wikiSite: "calamity", slug: "Desert_Scourge", img: "Desert_Scourge.png", tips: ["Используйте пробивающее оружие или кнуты по сегментам червя.", "Не выходите из пустыни."] },
  { id: "eye-of-cthulhu", name: "Глаз Ктулху", era: "pre-hm", mod: "Terraria", isMini: false, biome: "Поверхность (ночь)", summon: "Подозрительный глаз", tier: "early", wikiSite: "terraria", slug: "Eye_of_Cthulhu", img: "Eye_of_Cthulhu.png", tips: ["В Вечности–Мести добавлен длинный закадровый рывок Revengeance.", "Обязательно выбейте Щит Ктулху."] },
  { id: "crabulon", name: "Крабулон", era: "pre-hm", mod: "Calamity Mod", isMini: false, biome: "Грибной биом", summon: "Росток декаподита", tier: "early", wikiSite: "calamity", slug: "Crabulon", img: "Crabulon.png", tips: ["Постройте 3 широкие платформы и постоянно двигайтесь от спор.", "Не покидайте грибной биом."] },
  { id: "cursed-coffin", name: "Проклятый гроб", era: "pre-hm", mod: "Fargo's Souls", isMini: false, biome: "Пустыня / Пирамида", summon: "Саркофаг", tier: "mid_pre", wikiSite: "fargo", slug: "Cursed_Coffin", img: "Cursed_Coffin.png", tips: ["Следите за призрачными руками и проклятыми сферами.", "Выдерживайте ритм рывков вокруг центра арены."] },
  { id: "eater-of-worlds", name: "Пожиратель миров", era: "pre-hm", mod: "Terraria", isMini: false, biome: "Искажение", summon: "Корм для червя", tier: "mid_pre", wikiSite: "terraria", slug: "Eater_of_Worlds", img: "Eater_of_Worlds.png", tips: ["В Fargo's Souls 2.0 полностью переработан.", "Обязательный дроп — Шарф-червь (−17% урона)."] },
  { id: "brain-of-cthulhu", name: "Мозг Ктулху", era: "pre-hm", mod: "Terraria", isMini: false, biome: "Багрянец", summon: "Кровавый позвоночник", tier: "mid_pre", wikiSite: "terraria", slug: "Brain_of_Cthulhu", img: "Brain_of_Cthulhu.png", tips: ["С Fargo's Best of Both Worlds получите и Мозг замешательства!", "На 2-й фазе следите за настоящим Мозгом."] },
  { id: "hive-mind", name: "Улей-разум", era: "pre-hm", mod: "Calamity Mod", isMini: false, biome: "Искажение", summon: "Тератома", tier: "mid_pre", wikiSite: "calamity", slug: "The_Hive_Mind", img: "The_Hive_Mind.png", tips: ["Быстро сносите миньонов и червя.", "На 2-й фазе летайте широким кругом."] },
  { id: "perforators", name: "Перфораторы", era: "pre-hm", mod: "Calamity Mod", isMini: false, biome: "Багрянец", summon: "Кровавая еда для червя", tier: "mid_pre", wikiSite: "calamity", slug: "The_Perforators", img: "The_Perforator_Hive.png", tips: ["Фокусируйте улей только когда активный червь мёртв.", "Опасайтесь ихорных капель сверху."] },
  { id: "queen-bee", name: "Королева пчёл", era: "pre-hm", mod: "Terraria", isMini: false, biome: "Джунгли", summon: "Абеминация", tier: "mid_pre", wikiSite: "terraria", slug: "Queen_Bee", img: "Queen_Bee.png", tips: ["Обязательна для призывателя: Пчелиная броня и Зачарование Пчелы.", "Используйте Безоар / противоядие."] },
  { id: "deerclops", name: "Циклоп-олень", era: "pre-hm", mod: "Terraria", isMini: false, biome: "Снежный биом", summon: "Оленья штука", tier: "mid_pre", wikiSite: "terraria", slug: "Deerclops", img: "Deerclops.png", tips: ["Держитесь ближе к боссу от ледяных волн и теневых рук."] },
  { id: "skeletron", name: "Скелетрон", era: "pre-hm", mod: "Terraria", isMini: false, biome: "Данж (ночь)", summon: "Старик", tier: "mid_pre", wikiSite: "terraria", slug: "Skeletron", img: "Skeletron_Head.png", tips: ["В Вечности обязательно снесите обе руки до фазы головы.", "Открывает Данж, Кости и Бездну Calamity."] },
  { id: "slime-god", name: "Бог слизней", era: "pre-hm", mod: "Calamity Mod", isMini: false, biome: "Поверхность", summon: "Перегруженная слизь", tier: "late_pre", wikiSite: "calamity", slug: "The_Slime_God", img: "The_Slime_God_Core.png", tips: ["Уничтожьте обоих стражей, затем добивайте ядро.", "Открывает Статигелевую броню."] },
  { id: "deviantt", name: "Девиант", era: "pre-hm", mod: "Fargo's Souls", isMini: false, biome: "Любой", summon: "Сверкающий подарок", tier: "late_pre", wikiSite: "fargo", slug: "Deviantt", img: "Deviantt.png", tips: ["Один из лучших боёв пре-хардмода в Fargo's Souls 2.0!", "Выучите её цикл атак и не жалейте зелья."] },
  { id: "wall-of-flesh", name: "Стена плоти", era: "pre-hm", mod: "Terraria", isMini: false, biome: "Преисподняя", summon: "Кукла вуду гида", tier: "late_pre", wikiSite: "terraria", slug: "Wall_of_Flesh", img: "Wall_of_Flesh.png", tips: ["Длинный мост через Ад + Better Zoom.", "Открывает Хардмод и Эмблемы."] },

  // ===== HARDMODE (29 stages) =====
  { id: "earth-elemental", name: "Земляной элементаль", era: "hm", mod: "Calamity Mod", isMini: true, biome: "Пещеры", summon: "Естественный спавн", tier: "early_hm", wikiSite: "calamity", slug: "Earth_Elemental", img: "Earth_Elemental.png", tips: ["Полезный ранний мини-босс для фарма оружия."] },
  { id: "cloud-elemental", name: "Облачный элементаль", era: "hm", mod: "Calamity Mod", isMini: true, biome: "Небо (дождь)", summon: "Естественный спавн", tier: "early_hm", wikiSite: "calamity", slug: "Cloud_Elemental", img: "Cloud_Elemental.png", tips: ["Уворачивайтесь от торнадо в воздухе."] },
  { id: "giant-clam-hm", name: "Гигантский моллюск (HM)", era: "hm", mod: "Calamity Mod", isMini: true, biome: "Затерянное море", summon: "Естественный спавн (HM)", tier: "early_hm", wikiSite: "calamity", slug: "Giant_Clam", img: "Giant_Clam.png", tips: ["Усиленная хардмодная версия с телепортом и жемчугами."] },
  { id: "queen-slime", name: "Королева слизней", era: "hm", mod: "Terraria", isMini: false, biome: "Святой биом", summon: "Желатиновый кристалл", tier: "early_hm", wikiSite: "terraria", slug: "Queen_Slime", img: "Queen_Slime.png", tips: ["Полностью переработана в Fargo's Souls 2.0!", "Дропает Посох клинков."] },
  { id: "cryogen", name: "Криоген", era: "hm", mod: "Calamity Mod", isMini: false, biome: "Снежный биом", summon: "Криоключ", tier: "early_hm", wikiSite: "calamity", slug: "Cryogen", img: "Cryogen.png", tips: ["Оставайтесь в снежном биоме.", "Открывает Крионитовую руду."] },
  { id: "banished-baron", name: "Изгнанный барон", era: "hm", mod: "Fargo's Souls", isMini: false, biome: "Океан", summon: "Призывалка Барона", tier: "early_hm", wikiSite: "fargo", slug: "Banished_Baron", img: "Banished_Baron.png", tips: ["Механизированный морской босс. Бойтесь торпед и гарпунов."] },
  { id: "destroyer", name: "Уничтожитель", era: "hm", mod: "Terraria", isMini: false, biome: "Поверхность (ночь)", summon: "Механический червь", tier: "mid_hm", wikiSite: "terraria", slug: "The_Destroyer", img: "The_Destroyer.png", tips: ["Бейте с высоты и быстро чистите зондов."] },
  { id: "twins", name: "Близнецы", era: "hm", mod: "Terraria", isMini: false, biome: "Поверхность (ночь)", summon: "Механический глаз", tier: "mid_hm", wikiSite: "terraria", slug: "The_Twins", img: "Spazmatism.png", tips: ["Фокусируйте Спазматизма первым!"] },
  { id: "skeletron-prime", name: "Скелетрон Прайм", era: "hm", mod: "Terraria", isMini: false, biome: "Поверхность (ночь)", summon: "Механический череп", tier: "mid_hm", wikiSite: "terraria", slug: "Skeletron_Prime", img: "Skeletron_Prime.png", tips: ["Ломайте Лазер и Пушку в первую очередь."] },
  { id: "aquatic-scourge", name: "Акватический бич", era: "hm", mod: "Calamity Mod", isMini: false, biome: "Сернистое море", summon: "Морепродукты", tier: "mid_hm", wikiSite: "calamity", slug: "Aquatic_Scourge", img: "Aquatic_Scourge.png", tips: ["Избегайте токсичных облаков."] },
  { id: "brimstone-elemental", name: "Серный элементаль", era: "hm", mod: "Calamity Mod", isMini: false, biome: "Серные скалы", summon: "Обугленный идол", tier: "mid_hm", wikiSite: "calamity", slug: "Brimstone_Elemental", img: "Brimstone_Elemental.png", tips: ["В фазе кокона концентрируйтесь на уклонении."] },
  { id: "calamitas-clone", name: "Клон Каламитас", era: "hm", mod: "Calamity Mod", isMini: false, biome: "Поверхность (ночь)", summon: "Око опустошения", tier: "mid_hm", wikiSite: "calamity", slug: "Calamitas_Clone", img: "Calamitas_Clone.png", tips: ["В Вечности–Мести переработанный ИИ из Calamity DLC!"] },
  { id: "lifelight", name: "Светоч жизни", era: "hm", mod: "Fargo's Souls", isMini: false, biome: "Святой биом", summon: "Призывалка Светоча", tier: "mid_hm", wikiSite: "fargo", slug: "Lifelight", img: "Lifelight.png", tips: ["Красивый буллет-хелл босс Fargo's Souls. Better Zoom обязателен."] },
  { id: "plantera", name: "Плантера", era: "hm", mod: "Terraria", isMini: false, biome: "Подземные джунгли", summon: "Бутон Плантеры", tier: "late_hm", wikiSite: "terraria", slug: "Plantera", img: "Plantera.png", tips: ["Большая арена с Ore Excavator. Кружите во 2-й фазе."] },
  { id: "cragmaw-mire", name: "Крагмоу Майр", era: "hm", mod: "Calamity Mod", isMini: true, biome: "Сернистое море", summon: "Кислотный дождь T2", tier: "late_hm", wikiSite: "calamity", slug: "Cragmaw_Mire", img: "Cragmaw_Mire.png", tips: ["Бейте с воздуха и избегайте захвата."] },
  { id: "armored-digger", name: "Бронированный копатель", era: "hm", mod: "Calamity Mod", isMini: true, biome: "Пещеры", summon: "Естественный спавн", tier: "late_hm", wikiSite: "calamity", slug: "Armored_Digger", img: "Armored_Digger.png", tips: ["Быстро уничтожается пробивающим оружием."] },
  { id: "great-sand-shark", name: "Великая песчаная акула", era: "hm", mod: "Calamity Mod", isMini: true, biome: "Пустыня (буря)", summon: "10 песчаных акул в бурю", tier: "late_hm", wikiSite: "calamity", slug: "Great_Sand_Shark", img: "Great_Sand_Shark.png", tips: ["Держитесь в воздухе на крыльях."] },
  { id: "leviathan-anahita", name: "Анахита и Левиафан", era: "hm", mod: "Calamity Mod", isMini: false, biome: "Океан", summon: "Убить ??? в океане", tier: "late_hm", wikiSite: "calamity", slug: "Leviathan_and_Anahita", img: "Anahita.png", tips: ["Следите за рывками Левиафана по широкой дуге."] },
  { id: "astrum-aureus", name: "Аструм Ауреус", era: "hm", mod: "Calamity Mod", isMini: false, biome: "Астральная инфекция", summon: "Астральное ядро", tier: "late_hm", wikiSite: "calamity", slug: "Astrum_Aureus", img: "Astrum_Aureus.png", tips: ["Не теряйте скорость на его прыжках."] },
  { id: "golem", name: "Голем", era: "hm", mod: "Terraria", isMini: false, biome: "Храм джунглей", summon: "Ячейка питания", tier: "late_hm", wikiSite: "terraria", slug: "Golem", img: "Golem.png", tips: ["В Вечности заметно агрессивнее ваниллы!"] },
  { id: "plaguebringer", name: "Чумная дева", era: "hm", mod: "Calamity Mod", isMini: true, biome: "Джунгли", summon: "Естественный спавн", tier: "late_hm", wikiSite: "calamity", slug: "Plaguebringer", img: "Plaguebringer.png", tips: ["Разминка перед Голиафом-чумовозцем."] },
  { id: "plaguebringer-goliath", name: "Голиаф-чумовозец", era: "hm", mod: "Calamity Mod", isMini: false, biome: "Подземные джунгли", summon: "Абомбинация", tier: "late_hm", wikiSite: "calamity", slug: "The_Plaguebringer_Goliath", img: "The_Plaguebringer_Goliath.png", tips: ["Большая вертикальная арена против ракет и таранов."] },
  { id: "empress-of-light", name: "Императрица света", era: "hm", mod: "Terraria", isMini: false, biome: "Святой биом", summon: "Призматическая златоглазка", tier: "late_hm", wikiSite: "terraria", slug: "Empress_of_Light", img: "Empress_of_Light.png", tips: ["Ключевая цель призывателя: Калейдоскоп (ночь) и Террапризма (день)!"] },
  { id: "duke-fishron", name: "Герцог Рыброн", era: "hm", mod: "Terraria", isMini: false, biome: "Океан", summon: "Трюфельный червь", tier: "late_hm", wikiSite: "terraria", slug: "Duke_Fishron", img: "Duke_Fishron.png", tips: ["Вертикальные рывки на 3-й фазе. Топовые крылья до Лунного Лорда."] },
  { id: "ravager", name: "Разоритель", era: "hm", mod: "Calamity Mod", isMini: false, biome: "Поверхность", summon: "Свисток смерти", tier: "late_hm", wikiSite: "calamity", slug: "Ravager", img: "Ravager.png", tips: ["Сломайте клешни и пушки в первую очередь."] },
  { id: "betsy", name: "Бетси", era: "hm", mod: "Terraria", isMini: false, biome: "Армия Древних T3", summon: "Финал волны", tier: "late_hm", wikiSite: "terraria", slug: "Betsy", img: "Betsy.png", tips: ["Полностью переработана в Fargo's Souls 2.0!"] },
  { id: "lunatic-cultist", name: "Лунатик-культист", era: "hm", mod: "Terraria", isMini: false, biome: "Данж", summon: "Культисты", tier: "late_hm", wikiSite: "terraria", slug: "Lunatic_Cultist", img: "Lunatic_Cultist.png", tips: ["Полностью переработан в Fargo's Souls 2.0!"] },
  { id: "astrum-deus", name: "Аструм Деус", era: "hm", mod: "Calamity Mod", isMini: false, biome: "Астральная инфекция", summon: "Звёздное ядро", tier: "late_hm", wikiSite: "calamity", slug: "Astrum_Deus", img: "Astrum_Deus.png", tips: ["Пробивающее оружие сияет на разделённой фазе."] },
  { id: "moon-lord", name: "Лунный Лорд", era: "hm", mod: "Terraria", isMini: false, biome: "Поверхность", summon: "Небесная печать", tier: "late_hm", wikiSite: "terraria", slug: "Moon_Lord", img: "Moon_Lord.png", tips: ["Синхронно доведите HP рук и лба до минимума."] },

  // ===== POST-MOON LORD (9 stages) =====
  { id: "profaned-guardians", name: "Скверноземцы-стражи", era: "post-ml", mod: "Calamity Mod", isMini: false, biome: "Освящение / Ад", summon: "Осквернённый осколок", tier: "post_ml", wikiSite: "calamity", slug: "Profaned_Guardians", img: "Profaned_Guardian_Commander.png", tips: ["Сначала целитель, затем защитник, затем командир."] },
  { id: "dragonfolly", name: "Драконофоллия", era: "post-ml", mod: "Calamity Mod", isMini: false, biome: "Джунгли", summon: "Экзотические феромоны", tier: "post_ml", wikiSite: "calamity", slug: "Dragonfolly", img: "Dragonfolly.png", tips: ["Летайте широким кругом, избегая перьев."] },
  { id: "providence", name: "Провиденс", era: "post-ml", mod: "Calamity Mod", isMini: false, biome: "Освящение или Ад", summon: "Осквернённое ядро", tier: "post_ml", wikiSite: "calamity", slug: "Providence,_the_Profaned_Goddess", img: "Providence,_the_Profaned_Goddess.png", tips: ["Не улетайте далеко от богини. На коконе ловите только зелёные сферы."] },
  { id: "storm-weaver", name: "Ткач бури", era: "post-ml", mod: "Calamity Mod", isMini: false, biome: "Космос", summon: "Руна Космоса", tier: "post_ml", wikiSite: "calamity", slug: "Storm_Weaver", img: "Storm_Weaver.png", tips: ["Бейте строго по хвосту на 1-й фазе."] },
  { id: "ceaseless-void", name: "Бесконечная пустота", era: "post-ml", mod: "Calamity Mod", isMini: false, biome: "Данж", summon: "Руна Космоса", tier: "post_ml", wikiSite: "calamity", slug: "Ceaseless_Void", img: "Ceaseless_Void.png", tips: ["Большой зал в Данже + снос тёмных энергий."] },
  { id: "signus", name: "Сигнус", era: "post-ml", mod: "Calamity Mod", isMini: false, biome: "Ад", summon: "Руна Космоса", tier: "post_ml", wikiSite: "calamity", slug: "Signus,_Envoy_of_the_Devourer", img: "Signus,_Envoy_of_the_Devourer.png", tips: ["Длинный мост и внимательный контроль телепортов."] },
  { id: "polterghast", name: "Полтергаст", era: "post-ml", mod: "Calamity Mod", isMini: false, biome: "Данж", summon: "Necroplasmic Beacon", tier: "post_ml", wikiSite: "calamity", slug: "Polterghast", img: "Polterghast.png", tips: ["Ровный круговой темп в просторной комнате Данжа."] },
  { id: "old-duke", name: "Старый герцог", era: "post-ml", mod: "Calamity Mod", isMini: false, biome: "Сернистое море", summon: "Кровавый червь", tier: "post_ml", wikiSite: "calamity", slug: "The_Old_Duke", img: "The_Old_Duke.png", tips: ["Обновлённый сложный ИИ в Calamity DLC!"] },
  { id: "devourer-of-gods", name: "Пожиратель богов", era: "post-ml", mod: "Calamity Mod", isMini: false, biome: "Поверхность", summon: "Космический червь", tier: "post_ml", wikiSite: "calamity", slug: "The_Devourer_of_Gods", img: "The_Devourer_of_Gods.png", tips: ["Не подпускайте голову на скорости. Спокойно проходите лазерные сетки."] },

  // ===== CHAMPIONS & ENDGAME (14 individual stages) =====
  { id: "champ-timber", name: "Чемпион Леса", era: "endgame", mod: "Fargo's Souls", isMini: false, biome: "Лес", summon: "Сигил Чемпиона", tier: "endgame", wikiSite: "fargo", slug: "Champion_of_Timber", img: "Champion_of_Timber.png", tips: ["Первый Чемпион Fargo's Souls."] },
  { id: "champ-terra", name: "Чемпион Земли", era: "endgame", mod: "Fargo's Souls", isMini: false, biome: "Пещеры", summon: "Сигил Чемпиона", tier: "endgame", wikiSite: "fargo", slug: "Champion_of_Terra", img: "Champion_of_Terra.png", tips: ["Подготовьте просторную подземную арену."] },
  { id: "champ-spirit", name: "Чемпион Духа", era: "endgame", mod: "Fargo's Souls", isMini: false, biome: "Пустыня", summon: "Сигил Чемпиона", tier: "endgame", wikiSite: "fargo", slug: "Champion_of_Spirit", img: "Champion_of_Spirit.png", tips: ["Уворачивайтесь от перекрестия лазеров."] },
  { id: "champ-nature", name: "Чемпион Природы", era: "endgame", mod: "Fargo's Souls", isMini: false, biome: "Джунгли", summon: "Сигил Чемпиона", tier: "endgame", wikiSite: "fargo", slug: "Champion_of_Nature", img: "Champion_of_Nature.png", tips: ["Фокусируйте активные головы по очереди."] },
  { id: "champ-life", name: "Чемпион Жизни", era: "endgame", mod: "Fargo's Souls", isMini: false, biome: "Святой биом", summon: "Сигил Чемпиона", tier: "endgame", wikiSite: "fargo", slug: "Champion_of_Life", img: "Champion_of_Life.png", tips: ["Губка (The Sponge) обязательна."] },
  { id: "champ-shadow", name: "Чемпион Тени", era: "endgame", mod: "Fargo's Souls", isMini: false, biome: "Искажение / Багрянец", summon: "Сигил Чемпиона", tier: "endgame", wikiSite: "fargo", slug: "Champion_of_Shadow", img: "Champion_of_Shadow.png", tips: ["Кружите на средней дистанции вокруг ядра."] },
  { id: "champ-will", name: "Чемпион Воли", era: "endgame", mod: "Fargo's Souls", isMini: false, biome: "Океан", summon: "Сигил Чемпиона", tier: "endgame", wikiSite: "fargo", slug: "Champion_of_Will", img: "Champion_of_Will.png", tips: ["Опасайтесь пробивающих лучей."] },
  { id: "champ-death", name: "Чемпион Смерти", era: "endgame", mod: "Fargo's Souls", isMini: false, biome: "Поверхность", summon: "Сигил Чемпиона", tier: "endgame", wikiSite: "fargo", slug: "Champion_of_Death", img: "Champion_of_Death.png", tips: ["Финальный из восьми Чемпионов."] },
  { id: "eridanus", name: "Эридан, Чемпион Космоса", era: "endgame", mod: "Fargo's Souls", isMini: false, biome: "Космос", summon: "Космический сигил", tier: "endgame", wikiSite: "fargo", slug: "Eridanus,_Champion_of_Cosmos", img: "Eridanus,_Champion_of_Cosmos.png", tips: ["Многофазный бой с полной сменой стихий."] },
  { id: "yharon", name: "Ярон, Дракон Возрождения", era: "endgame", mod: "Calamity Mod", isMini: false, biome: "Джунгли", summon: "Благословлённое яйцо феникса", tier: "endgame", wikiSite: "calamity", slug: "Yharon,_Dragon_of_Rebirth", img: "Yharon,_Dragon_of_Rebirth.png", tips: ["Не выходите за огненные стены. Открывает Аурическую руду!"] },
  { id: "exo-mechs", name: "Экзо-мехи", era: "endgame", mod: "Calamity Mod", isMini: false, biome: "Поверхность", summon: "Дешифратор Дрэйдона", tier: "endgame", wikiSite: "calamity", slug: "Exo_Mechs", img: "Ares_Body.png", tips: ["Переработаны в Calamity DLC! Убивайте неудобного меха первым."] },
  { id: "supreme-calamitas", name: "Высшая ведьма, Каламитас", era: "endgame", mod: "Calamity Mod", isMini: false, biome: "Арена", summon: "Алтарь Проклятых", tier: "endgame", wikiSite: "calamity", slug: "Supreme_Witch,_Calamitas", img: "Supreme_Witch,_Calamitas.png", tips: ["Строго оставайтесь внутри квадратной арены!"] },
  { id: "abominationn", name: "Мерзость", era: "endgame", mod: "Fargo's Souls", isMini: false, biome: "Поверхность", summon: "Эмблема Мерзости", tier: "endgame", wikiSite: "fargo", slug: "Abominationn", img: "Abominationn.png", tips: ["Предпоследний босс Fargo's Souls 2.0!"] },
  { id: "mutant", name: "Мутант", era: "endgame", mod: "Fargo's Souls", isMini: false, biome: "Поверхность", summon: "Эмблема Мутанта", tier: "endgame", wikiSite: "fargo", slug: "Mutant", img: "Mutant.png", tips: ["Финальный босс сборки! Награда — Душа Вечности."] }
];
