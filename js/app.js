// Fargo5.wiki v2 — Authentic Terraria UI, Real Wiki Links & Sprites, Categorized Search
(function () {
  const WIKI_BASES = {
    terraria: "https://terraria.wiki.gg",
    calamity: "https://calamitymod.wiki.gg",
    fargo: "https://fargosmods.wiki.gg",
    alchemist: "https://alchemistnpc.fandom.com"
  };

  const DIFFS = {
    classic: { label: "Классика", slots: 5, isMaso: false },
    expert: { label: "Эксперт", slots: 6, isMaso: false },
    master: { label: "Мастер", slots: 7, isMaso: false },
    eternity: { label: "Вечность (Eternity)", slots: 7, isMaso: false },
    "eternity-rev": { label: "Вечность–Месть", slots: 7, isMaso: false },
    masochist: { label: "Мазохист (Masochist)", slots: 8, isMaso: true },
    "masochist-death": { label: "Мазохист–Смерть", slots: 8, isMaso: true }
  };

  const CLASSES = {
    melee: { label: "Воин", icon: "⚔" },
    ranged: { label: "Стрелок", icon: "🏹" },
    mage: { label: "Маг", icon: "✨" },
    summoner: { label: "Призыватель", icon: "👁" },
    rogue: { label: "Разбойник", icon: "🗡" },
    thrower: { label: "Метатель", icon: "✦" }
  };

  const TYPE_LABELS = {
    weapon: "Оружие",
    armor: "Броня",
    accessory: "Аксессуары",
    enchantment: "Зачарования / Силы / Души",
    potion: "Зелья и баффы"
  };

  const TYPE_ICONS = {
    weapon: "⚔", armor: "🛡", accessory: "◈", enchantment: "⬢", potion: "⚗"
  };

  const RARITY_COLOR = {
    white: "#ffffff", blue: "#9696ff", green: "#96ff96", orange: "#ffc896",
    lightred: "#ff9696", pink: "#ff96ff", lightpurple: "#d2a0ff", lime: "#96ff0a",
    yellow: "#ffff0a", cyan: "#05c8ff", red: "#ff2864", purple: "#b428ff",
    turquoise: "#00ffc8", gold: "#ffe066", calamity: "#ff7352", rainbow: "#56f0ff"
  };

  const ERA_LABELS = {
    "pre-hm": "ПРЕ-ХАРДМОД",
    "hm": "ХАРДМОД",
    "post-ml": "ПОСТ-ЛУННЫЙ ЛОРД",
    "endgame": "ЧЕМПИОНЫ И ЭНДГЕЙМ"
  };

  const apiSpriteCache = {};

  function getWikiUrl(entry) {
    const base = WIKI_BASES[entry.wikiSite] || WIKI_BASES.fargo;
    const slug = encodeURIComponent(entry.slug || "").replace(/%2C/g, ",").replace(/%27/g, "'");
    return `${base}/wiki/${slug}`;
  }

  function getWikiSiteName(wikiSite) {
    if (wikiSite === "terraria") return "Terraria Wiki";
    if (wikiSite === "calamity") return "Calamity Wiki";
    if (wikiSite === "alchemist") return "AlchemistNPC Wiki";
    return "Fargo's Mods Wiki";
  }

  function getSpriteUrl(entry) {
    if (!entry || !entry.img) return "";
    const base = WIKI_BASES[entry.wikiSite] || WIKI_BASES.terraria;
    return `${base}/wiki/Special:FilePath/${encodeURIComponent(entry.img)}`;
  }

  function renderSpriteImg(entry, fallbackIcon, rarity, altText) {
    const color = RARITY_COLOR[rarity] || "#e0ebff";
    const src = getSpriteUrl(entry);
    const cacheKey = `${entry.wikiSite}:${entry.slug}`;
    const safeAlt = (altText || entry.name || "").replace(/"/g, "&quot;");
    if (!src) {
      return `<div class="sprite-fallback" style="color:${color}">${fallbackIcon}</div>`;
    }
    return `<img src="${src}" alt="${safeAlt}" loading="lazy" referrerpolicy="no-referrer"
      data-site="${entry.wikiSite || "terraria"}" data-slug="${entry.slug || ""}" data-key="${cacheKey}"
      data-icon="${fallbackIcon}" data-color="${color}" onerror="window.__fargoImgFallback(this)" />`;
  }

  // Automatic fallback: tries MediaWiki pageimages API, then crisp rarity icon
  window.__fargoImgFallback = async function (img) {
    if (img.dataset.triedApi === "1") {
      const box = img.parentElement;
      if (box) {
        box.innerHTML = `<div class="sprite-fallback" style="color:${img.dataset.color || "#fff"}">${img.dataset.icon || "✦"}</div>`;
      }
      return;
    }
    img.dataset.triedApi = "1";
    const key = img.dataset.key;
    if (apiSpriteCache[key]) {
      img.src = apiSpriteCache[key];
      return;
    }
    const base = WIKI_BASES[img.dataset.site];
    const slug = img.dataset.slug;
    if (!base || !slug) {
      img.dispatchEvent(new Event("error"));
      return;
    }
    try {
      const url = `${base}/api.php?action=query&titles=${encodeURIComponent(slug)}&prop=pageimages&pithumbsize=128&format=json&origin=*`;
      const res = await fetch(url);
      const data = await res.json();
      const pages = data?.query?.pages || {};
      const first = Object.values(pages)[0];
      const thumb = first?.thumbnail?.source;
      if (thumb) {
        apiSpriteCache[key] = thumb;
        img.src = thumb;
        return;
      }
    } catch {
      // Fallback to crisp symbol badge below
    }
    const box = img.parentElement;
    if (box) {
      box.innerHTML = `<div class="sprite-fallback" style="color:${img.dataset.color || "#fff"}">${img.dataset.icon || "✦"}</div>`;
    }
  };

  const state = {
    tab: "guide",
    diff: "eternity",
    cls: "summoner",
    era: "all",
    showMini: true,
    activeBossId: window.FARGO5_BOSSES[0].id,
    defeated: loadDefeated()
  };

  function loadDefeated() {
    try { return new Set(JSON.parse(localStorage.getItem("fargo5_defeated") || "[]")); }
    catch { return new Set(); }
  }
  function saveDefeated() {
    localStorage.setItem("fargo5_defeated", JSON.stringify([...state.defeated]));
  }

  function getFilteredBosses() {
    return window.FARGO5_BOSSES.filter((b) => {
      if (state.era !== "all" && b.era !== state.era) return false;
      if (!state.showMini && b.isMini) return false;
      return true;
    });
  }

  function updateControls() {
    const d = DIFFS[state.diff];
    document.querySelectorAll("#difficultyPills .sw-pill").forEach((el) => {
      el.classList.toggle("active", el.dataset.diff === state.diff);
    });
    document.querySelectorAll("#classPills .sw-pill").forEach((el) => {
      el.classList.toggle("active", el.dataset.cls === state.cls);
    });

    const badge = document.getElementById("slotBadge");
    badge.classList.toggle("maso", d.isMaso);
    badge.querySelector(".slot-num").textContent = String(d.slots);
    badge.querySelector(".slot-txt").innerHTML =
      `слотов акс.<br/><small>${d.isMaso ? "+1 за Мазохист • " : ""}+ крылья + обувь</small>`;

    const pct = Math.round((state.defeated.size / window.FARGO5_BOSSES.length) * 100);
    document.getElementById("progressFill").style.width = `${pct}%`;
    document.getElementById("progressCount").textContent = `${state.defeated.size} / ${window.FARGO5_BOSSES.length} (${pct}%)`;
  }

  function renderBossList() {
    const list = document.getElementById("bossList");
    const bosses = getFilteredBosses();
    if (!bosses.some((b) => b.id === state.activeBossId) && bosses.length) {
      state.activeBossId = bosses[0].id;
    }

    let html = "";
    let lastEra = "";
    bosses.forEach((b) => {
      if (b.era !== lastEra) {
        lastEra = b.era;
        html += `<div class="era-divider">${ERA_LABELS[b.era] || b.era}</div>`;
      }
      const dotCls = b.mod === "Calamity Mod" ? "calamity" : b.mod === "Fargo's Souls" ? "fargo" : "terraria";
      const isDef = state.defeated.has(b.id);
      const isAct = b.id === state.activeBossId;
      const num = window.FARGO5_BOSSES.indexOf(b) + 1;
      html += `
        <div class="boss-row ${isAct ? "active" : ""} ${isDef ? "defeated" : ""}" data-id="${b.id}">
          <input type="checkbox" class="boss-cb" data-cb="${b.id}" ${isDef ? "checked" : ""} />
          <div class="boss-row-thumb">${renderSpriteImg(b, b.isMini ? "◆" : "☠", b.isMini ? "yellow" : "red", b.name)}</div>
          <div class="boss-row-info">
            <span class="boss-row-name">#${num} ${b.name}</span>
            <span class="boss-row-meta"><span class="mod-dot ${dotCls}"></span>${b.isMini ? "Мини-босс • " : ""}${b.mod}</span>
          </div>
        </div>
      `;
    });

    list.innerHTML = html;

    list.querySelectorAll(".boss-row").forEach((row) => {
      row.addEventListener("click", (e) => {
        if (e.target.classList.contains("boss-cb")) return;
        state.activeBossId = row.dataset.id;
        renderBossList();
        renderStage();
      });
    });

    list.querySelectorAll(".boss-cb").forEach((cb) => {
      cb.addEventListener("change", () => {
        if (cb.checked) state.defeated.add(cb.dataset.cb);
        else state.defeated.delete(cb.dataset.cb);
        saveDefeated();
        updateControls();
        renderBossList();
      });
    });
  }

  function renderSlotCard(itemId, kindLabel, extraCls = "") {
    const it = window.FARGO5_ITEMS[itemId];
    if (!it) return "";
    return `
      <div class="inv-slot ${extraCls}" data-item="${itemId}">
        <div class="slot-sprite">${renderSpriteImg(it, TYPE_ICONS[it.type] || "✦", it.rarity, it.name)}</div>
        <div class="slot-body">
          <span class="slot-kind ${extraCls.includes("maso-slot") ? "maso" : ""}">${kindLabel}</span>
          <span class="slot-name r-${it.rarity || "white"}">${it.name}</span>
          <span class="slot-reforge">✦ ${it.reforge}</span>
          <span class="slot-sub">${it.stats}</span>
        </div>
      </div>
    `;
  }

  function renderStage() {
    const wrap = document.getElementById("stageWorkspace");
    const idx = window.FARGO5_BOSSES.findIndex((b) => b.id === state.activeBossId);
    const boss = window.FARGO5_BOSSES[idx] || window.FARGO5_BOSSES[0];
    const tier = window.FARGO5_TIERS[boss.tier];
    const d = DIFFS[state.diff];
    const c = CLASSES[state.cls];

    const weapons = tier.weapons[state.cls] || tier.weapons.summoner;
    const armorId = tier.armor[state.cls] || tier.armor.summoner;
    const accBase = tier.accessories.slice(0, d.isMaso ? 7 : d.slots);
    const prev = idx > 0 ? window.FARGO5_BOSSES[idx - 1] : null;
    const next = idx < window.FARGO5_BOSSES.length - 1 ? window.FARGO5_BOSSES[idx + 1] : null;
    const modBadgeCls = boss.mod === "Calamity Mod" ? "cal" : boss.mod === "Fargo's Souls" ? "far" : "";

    wrap.innerHTML = `
      <div class="stage-hero">
        <div class="boss-portrait">${renderSpriteImg(boss, boss.isMini ? "◆" : "☠", boss.isMini ? "yellow" : "red", boss.name)}</div>
        <div class="stage-hero-info">
          <div class="stage-kicker">ЭТАП #${idx + 1} ИЗ ${window.FARGO5_BOSSES.length} • ${c.icon} ${c.label.toUpperCase()} • ${d.label.toUpperCase()}</div>
          <h1>${boss.name}</h1>
          <div class="meta-badges">
            <span class="m-badge ${modBadgeCls}">${boss.mod}</span>
            ${boss.isMini ? `<span class="m-badge mini">Мини-босс</span>` : `<span class="m-badge">Босс</span>`}
            <span class="m-badge">Биом: ${boss.biome}</span>
            <span class="m-badge">Призыв: ${boss.summon}</span>
          </div>
        </div>
        <div class="stage-hero-actions">
          <a class="btn-wiki-link" href="${getWikiUrl(boss)}" target="_blank" rel="noopener">
            ${getWikiSiteName(boss.wikiSite)} ↗
          </a>
          <div class="stage-arrows">
            <button class="btn-ghost" id="prevBtn" ${prev ? "" : "disabled"}>← Пред.</button>
            <button class="btn-ghost" id="nextBtn" ${next ? "" : "disabled"}>След. →</button>
          </div>
        </div>
      </div>

      <div class="inv-layout">
        <div style="display:flex; flex-direction:column; gap:16px">
          <div class="terraria-box">
            <div class="box-heading"><span>ОРУЖИЕ (${c.label.toUpperCase()})</span><span>Клик — полная wiki-статья</span></div>
            <div class="slots-grid">
              ${weapons.map((w, i) => renderSlotCard(w, i === 0 ? "Основной слот #1" : `Альтернатива #${i + 1}`)).join("")}
            </div>
          </div>

          <div class="terraria-box">
            <div class="box-heading"><span>КОМПЛЕКТ БРОНИ</span><span>Перековка не требуется</span></div>
            <div class="slots-grid">
              ${renderSlotCard(armorId, "Полный сет брони")}
            </div>
          </div>
        </div>

        <div class="terraria-box">
          <div class="box-heading">
            <span>АКСЕССУАРЫ (${d.slots} ОСН.${d.isMaso ? " + МАЗОХИСТ" : ""})</span>
            <span>+ Wing / Shoe</span>
          </div>
          <div class="acc-column">
            ${accBase.map((a, i) => renderSlotCard(a, `Слот аксессуара #${i + 1}`)).join("")}
            ${d.isMaso ? renderSlotCard(tier.masochistSlot, "Слот #8 • БОНУС МАЗОХИСТА", "maso-slot") : ""}
            ${renderSlotCard("wing_slot_item", "Wing Slot Extra (выделенный)", "mod-extra")}
            ${renderSlotCard("terraspark_boots", "Shoe Slot (выделенный)", "mod-extra")}
          </div>
        </div>
      </div>

      <div class="bottom-stage-grid">
        <div class="terraria-box">
          <div class="box-heading"><span>ЗЕЛЬЯ И БАФФЫ (ALCHEMISTNPC + 30 ШТ = НАВСЕГДА)</span></div>
          <div class="slots-grid">
            ${tier.potions.map((p) => renderSlotCard(p, "Зелье / Комбинация")).join("")}
          </div>
        </div>

        <div class="terraria-box">
          <div class="box-heading"><span>ТАКТИКА И СОВЕТЫ СБОРКИ</span></div>
          <ul class="tactics-list">
            ${boss.tips.map((t) => `<li>${t}</li>`).join("")}
            <li>На сложности <strong>${d.label}</strong> у вас <strong>${d.slots}</strong> основных слотов аксессуаров${d.isMaso ? " (включая 8-й бонусный слот Мазохиста!)" : ""} + отдельные слоты крыльев и обуви.</li>
            <li>Используйте <strong>Better Zoom</strong> для широкого обзора арены и <strong>Boss Cursor</strong>, если босс уходит за пределы экрана.</li>
          </ul>
        </div>
      </div>
    `;

    wrap.querySelectorAll(".inv-slot").forEach((el) => {
      el.addEventListener("click", () => openItemWiki(el.dataset.item));
    });

    const pb = document.getElementById("prevBtn");
    const nb = document.getElementById("nextBtn");
    if (pb && prev) pb.onclick = () => { state.activeBossId = prev.id; renderBossList(); renderStage(); };
    if (nb && next) nb.onclick = () => { state.activeBossId = next.id; renderBossList(); renderStage(); };
  }

  // Rich Two-Column Terraria Wiki Article Modal
  function openItemWiki(itemId) {
    const it = window.FARGO5_ITEMS[itemId];
    if (!it) return;
    const modal = document.getElementById("itemModal");
    const body = document.getElementById("modalBody");
    const wikiUrl = getWikiUrl(it);

    body.innerHTML = `
      <div class="wiki-article">
        <div class="wiki-article-main">
          <h2 class="r-${it.rarity || "white"}">${it.name}</h2>
          <p style="font-size:15px; color:#dce6ff; margin-top:4px;">${it.summary || it.stats}</p>

          <div class="wiki-section">
            <h3>Подробное описание и механика</h3>
            <p>${it.details || it.summary}</p>
          </div>

          <div class="wiki-section">
            <h3>Синергия со сборкой Fargo's Souls 2.0 + Calamity</h3>
            <p>${it.synergy || "Хорошо сочетается со стандартной прогрессией класса."}</p>
          </div>

          <div class="wiki-section">
            <h3>Почему стоит брать на этом этапе</h3>
            <p>${it.whyBest || "Оптимальное соотношение урона, выживаемости и простоты получения."}</p>
          </div>

          <div class="wiki-section">
            <h3>Как получить / рецепт крафта</h3>
            <p>${it.obtain}</p>
          </div>

          <div class="wiki-section">
            <h3>Рекомендуемая перековка (зачарование)</h3>
            <p><strong style="color:#ffe699">${it.reforge}</strong> — ориентируйтесь на <em>Охранный (+4 защиты)</em> для Мазохиста и сложных буллет-хелл боссов Вечности, либо на <em>Угрожающий (+4% урона)</em> для максимального DPS.</p>
          </div>
        </div>

        <aside class="wiki-infobox">
          <div class="infobox-head r-${it.rarity || "white"}">${it.name.split("(")[0].trim()}</div>
          <div class="infobox-sprite">${renderSpriteImg(it, TYPE_ICONS[it.type] || "✦", it.rarity, it.name)}</div>
          <table class="infobox-table">
            <tr><td>Мод</td><td>${it.mod}</td></tr>
            <tr><td>Тип</td><td>${TYPE_LABELS[it.type] || it.type}</td></tr>
            <tr><td>Класс</td><td>${CLASSES[it.cls]?.label || "Универсальный"}</td></tr>
            <tr><td>Эффект / урон</td><td>${it.damage || "—"}</td></tr>
            <tr><td>Скорость</td><td>${it.useTime || "—"}</td></tr>
            <tr><td>Отбрасывание</td><td>${it.knockback || "—"}</td></tr>
            <tr><td>Перековка</td><td style="color:#ffe699">${it.reforge}</td></tr>
          </table>
          <div class="infobox-cta">
            <a class="btn-wiki-link" href="${wikiUrl}" target="_blank" rel="noopener">
              Страница на ${getWikiSiteName(it.wikiSite)} ↗
            </a>
          </div>
        </aside>
      </div>
    `;
    modal.classList.remove("hidden");
  }

  function renderEncyclopedia() {
    const q = (document.getElementById("itemSearch").value || "").trim().toLowerCase();
    const typeF = document.getElementById("itemTypeFilter").value;
    const modF = document.getElementById("itemModFilter").value;
    const clsF = document.getElementById("itemClassFilter").value;

    const entries = Object.entries(window.FARGO5_ITEMS).filter(([, it]) => {
      if (typeF !== "all" && it.type !== typeF) return false;
      if (modF !== "all" && it.mod !== modF) return false;
      if (clsF !== "all" && it.cls !== clsF && it.cls !== "any") return false;
      if (q) {
        const hay = `${it.name} ${it.stats} ${it.summary || ""} ${it.details || ""} ${it.obtain || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const grid = document.getElementById("encGrid");
    grid.innerHTML = entries
      .map(([id, it]) => renderSlotCard(id, `${it.mod} • ${TYPE_LABELS[it.type] || it.type}`))
      .join("") || `<p style="color:#98a9cc">Ничего не найдено по вашему фильтру.</p>`;

    grid.querySelectorAll(".inv-slot").forEach((el) => {
      el.addEventListener("click", () => openItemWiki(el.dataset.item));
    });
  }

  function renderReforges() {
    document.getElementById("reforgesView").innerHTML = `
      <div class="wiki-table-wrap">
        <table class="wiki-table">
          <thead>
            <tr>
              <th>Класс</th>
              <th>Лучшая перековка оружия</th>
              <th>Аксессуары (Вечность)</th>
              <th>Аксессуары (Мазохист)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>⚔ Воин</strong></td><td>Легендарный (Legendary)</td><td>Охранный / Угрожающий</td><td>Охранный (+4 защиты)</td></tr>
            <tr><td><strong>🏹 Стрелок</strong></td><td>Нереальный (Unreal)</td><td>Угрожающий / Счастливый</td><td>Охранный / Угрожающий</td></tr>
            <tr><td><strong>✨ Маг</strong></td><td>Мифический (Mythical)</td><td>Угрожающий / Мистический</td><td>Охранный (+4 защиты)</td></tr>
            <tr><td><strong>👁 Призыватель</strong></td><td>Посохи: Безжалостный • Кнуты: Легендарный</td><td>Угрожающий (+4% урона)</td><td>Охранный (+4 защиты)</td></tr>
            <tr><td><strong>🗡 Разбойник / ✦ Метатель</strong></td><td>Безупречный (Flawless)</td><td>Угрожающий / Бесшумный</td><td>Охранный / Бесшумный</td></tr>
          </tbody>
        </table>
      </div>
      <div class="terraria-box">
        <div class="box-heading"><span>СЛОТЫ АКСЕССУАРОВ В СБОРКЕ</span></div>
        <ul class="tactics-list">
          <li><strong>Классика:</strong> 5 основных + <em>Wing Slot Extra</em> + <em>Shoe Slot</em> = 7 слотов.</li>
          <li><strong>Эксперт:</strong> 6 основных + крылья + обувь = 8 слотов.</li>
          <li><strong>Мастер / Вечность / Вечность–Месть:</strong> 7 основных + крылья + обувь = 9 слотов.</li>
          <li><strong>Мазохист / Мазохист–Смерть:</strong> <strong>8 основных слотов</strong> (+1 бонусный Fargo's!) + крылья + обувь = <strong>10 активных слотов</strong>!</li>
        </ul>
      </div>
    `;
  }

  function renderMods() {
    const q = (document.getElementById("modSearch").value || "").trim().toLowerCase();
    const cat = document.getElementById("modCatFilter").value;
    const mods = window.FARGO5_MODS.filter((m) => {
      if (cat !== "all" && m.category !== cat) return false;
      if (q && !`${m.name} ${m.desc} ${m.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
    document.getElementById("modsGrid").innerHTML = mods.map((m) => `
      <div class="mod-card">
        <div class="mod-top">
          <div><div class="mod-name">${m.name}</div><div class="mod-ver">${m.version}</div></div>
          <span class="mod-cat">${m.category}</span>
        </div>
        <div class="mod-desc">${m.desc}</div>
        <div class="mod-links">
          ${m.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join("")}
        </div>
      </div>
    `).join("");
  }

  // Categorized Global Search — fixes bug where only weapons appeared!
  function bindGlobalSearch() {
    const input = document.getElementById("globalSearch");
    const panel = document.getElementById("searchResults");

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) {
        panel.classList.add("hidden");
        return;
      }

      const groups = [];

      const bossHits = window.FARGO5_BOSSES.filter((b) =>
        `${b.name} ${b.mod} ${b.biome}`.toLowerCase().includes(q)
      ).slice(0, 5);
      if (bossHits.length) {
        groups.push({
          title: "БОССЫ И МИНИ-БОССЫ",
          rows: bossHits.map((b) => ({ kind: "boss", id: b.id, obj: b, name: b.name, sub: `${b.isMini ? "Мини-босс • " : ""}${b.mod}`, icon: "☠", rarity: b.isMini ? "yellow" : "red" }))
        });
      }

      // Separate bucket for each item type so armor/accessories/enchants/potions are never hidden behind weapons!
      ["weapon", "armor", "accessory", "enchantment", "potion"].forEach((t) => {
        const hits = Object.entries(window.FARGO5_ITEMS).filter(([, it]) =>
          it.type === t && `${it.name} ${it.stats} ${it.summary || ""} ${it.details || ""}`.toLowerCase().includes(q)
        ).slice(0, 4);
        if (hits.length) {
          groups.push({
            title: TYPE_LABELS[t].toUpperCase(),
            rows: hits.map(([id, it]) => ({ kind: "item", id, obj: it, name: it.name, sub: `${it.mod} • ${it.reforge}`, icon: TYPE_ICONS[t], rarity: it.rarity }))
          });
        }
      });

      const modHits = window.FARGO5_MODS.filter((m) =>
        `${m.name} ${m.desc}`.toLowerCase().includes(q)
      ).slice(0, 3);
      if (modHits.length) {
        groups.push({
          title: "МОДЫ СБОРКИ",
          rows: modHits.map((m) => ({ kind: "mod", id: m.name, obj: m, name: m.name, sub: `${m.version} • ${m.category}`, icon: "⚙", rarity: "cyan" }))
        });
      }

      if (!groups.length) {
        panel.innerHTML = `<div class="search-row"><span class="search-row-sub">Ничего не найдено по запросу «${q}»</span></div>`;
      } else {
        panel.innerHTML = groups.map((g) => `
          <div class="search-cat-head">${g.title}</div>
          ${g.rows.map((r) => `
            <div class="search-row" data-kind="${r.kind}" data-id="${r.id}">
              <div class="search-row-icon">${r.obj?.img ? renderSpriteImg(r.obj, r.icon, r.rarity, r.name) : `<div class="sprite-fallback">${r.icon}</div>`}</div>
              <div class="search-row-text">
                <span class="search-row-name r-${r.rarity || "white"}">${r.name}</span>
                <span class="search-row-sub">${r.sub}</span>
              </div>
            </div>
          `).join("")}
        `).join("");
      }

      panel.classList.remove("hidden");

      panel.querySelectorAll(".search-row[data-kind]").forEach((row) => {
        row.addEventListener("click", () => {
          panel.classList.add("hidden");
          input.value = "";
          if (row.dataset.kind === "boss") {
            switchTab("guide");
            state.activeBossId = row.dataset.id;
            renderBossList();
            renderStage();
          } else if (row.dataset.kind === "item") {
            openItemWiki(row.dataset.id);
          } else if (row.dataset.kind === "mod") {
            switchTab("mods");
            document.getElementById("modSearch").value = row.dataset.id;
            renderMods();
          }
        });
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".global-search")) panel.classList.add("hidden");
    });
  }

  function switchTab(tab) {
    state.tab = tab;
    document.querySelectorAll(".nav-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    document.querySelectorAll(".view-panel").forEach((p) => p.classList.toggle("active", p.id === `view-${tab}`));
    if (tab === "items") renderEncyclopedia();
    if (tab === "reforges") renderReforges();
    if (tab === "mods") renderMods();
  }

  // Bindings
  document.querySelectorAll(".nav-tab, .brand").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      if (el.dataset.tab) switchTab(el.dataset.tab);
    });
  });

  document.querySelectorAll("#difficultyPills .sw-pill").forEach((el) => {
    el.addEventListener("click", () => { state.diff = el.dataset.diff; updateControls(); renderStage(); });
  });
  document.querySelectorAll("#classPills .sw-pill").forEach((el) => {
    el.addEventListener("click", () => { state.cls = el.dataset.cls; updateControls(); renderStage(); });
  });
  document.querySelectorAll("#eraChips .era-chip").forEach((el) => {
    el.addEventListener("click", () => {
      state.era = el.dataset.era;
      document.querySelectorAll("#eraChips .era-chip").forEach((c) => c.classList.toggle("active", c === el));
      renderBossList();
      renderStage();
    });
  });
  document.getElementById("toggleMini").addEventListener("change", (e) => {
    state.showMini = e.target.checked;
    renderBossList();
    renderStage();
  });

  ["itemSearch", "itemTypeFilter", "itemModFilter", "itemClassFilter"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderEncyclopedia);
    document.getElementById(id).addEventListener("change", renderEncyclopedia);
  });
  ["modSearch", "modCatFilter"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderMods);
    document.getElementById(id).addEventListener("change", renderMods);
  });

  document.getElementById("modalClose").addEventListener("click", () => document.getElementById("itemModal").classList.add("hidden"));
  document.getElementById("itemModal").addEventListener("click", (e) => {
    if (e.target.id === "itemModal") e.target.classList.add("hidden");
  });

  bindGlobalSearch();
  updateControls();
  renderBossList();
  renderStage();
  renderReforges();
  renderMods();
})();
