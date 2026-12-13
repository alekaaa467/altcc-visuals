(() => {
  "use strict";

  /* ---------- mobile nav ---------- */

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      menuToggle.setAttribute("aria-label", open ? "Открыть меню" : "Закрыть меню");
      nav.classList.toggle("is-open", !open);
    });

    nav.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        menuToggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });
  }

  /* ---------- theme toggle ---------- */

  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("altcc-theme");
  if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      if (next === "dark") document.documentElement.dataset.theme = "dark";
      else delete document.documentElement.dataset.theme;
      localStorage.setItem("altcc-theme", next);
    });
  }

  /* ---------- reveal on scroll ---------- */

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  }

  /* ---------- toast ---------- */

  const toast = document.getElementById("toast");
  let toastTimer = 0;

  const showToast = (text) => {
    if (!toast) return;
    toast.textContent = text;
    toast.hidden = false;
    toast.classList.add("is-shown");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-shown");
      window.setTimeout(() => { toast.hidden = true; }, 300);
    }, 1800);
  };

  /* ---------- copy buttons ---------- */

  document.querySelectorAll(".copy-button").forEach((button) => {
    button.addEventListener("click", async () => {
      const targetId = button.getAttribute("data-copy");
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target) return;

      const text = target.textContent || "";
      try {
        await navigator.clipboard.writeText(text);
        const original = button.textContent;
        button.textContent = "Скопировано";
        window.setTimeout(() => { button.textContent = original; }, 1400);
      } catch {
        button.textContent = "Выделите текст выше";
      }
    });
  });

  /* ---------- demo menu data ---------- */

  const DEMO_CATEGORIES = [
    {
      id: "visuals",
      name: "Визуалы",
      sections: [
        {
          name: "Cosmetics",
          modules: [
            { id: "cosmetic", name: "Cosmetic", desc: "Capes + 3D previews", key: "C" },
            { id: "custom-swords", name: "Custom Swords", desc: "Custom rendering мечей" },
            { id: "china-hat", name: "China Hat", desc: "Головной аксессуар" },
            { id: "custom-pet", name: "Custom Pet", desc: "Питомец рядом с игроком" }
          ]
        },
        {
          name: "Visibility",
          modules: [
            { id: "fullbright", name: "FullBright", desc: "Полная яркость", key: "F" },
            { id: "target-glow", name: "Target Glow", desc: "Подсветка цели", key: "G" },
            { id: "zako-heart", name: "ZakoHeartIndicator", desc: "HP цели под прицелом" },
            { id: "pulse-echo", name: "Pulse + Echo", desc: "Visual-модуль профиля" }
          ]
        },
        {
          name: "Utils",
          modules: [
            { id: "optimization", name: "Optimization", desc: "Режим: Ультра", type: "mode", value: "Ультра", options: ["Ультра"] },
            { id: "assist", name: "Assist", desc: "Item keybinds серверов" }
          ]
        }
      ]
    },
    {
      id: "emotes",
      name: "Эмоции",
      sections: [
        {
          name: "Emotion Wheel",
          modules: [
            { id: "emote-wheel", name: "Emotion Wheel", desc: "Клавиша B", key: "B" },
            { id: "emote-loop", name: "Looping", desc: "Повтор эмоции" },
            { id: "emote-stop-move", name: "Stop on move", desc: "Стоп при движении" }
          ]
        },
        {
          name: "Скорость",
          modules: [
            { id: "emote-speed", name: "Speed", desc: "Скорость воспроизведения", type: "slider", min: 0.25, max: 3, step: 0.05, value: 1, unit: "x" }
          ]
        }
      ]
    },
    {
      id: "atmosphere",
      name: "Атмосфера",
      sections: [
        {
          name: "Seasons",
          modules: [
            { id: "season-winter", name: "Зима", desc: "Snow + trails" },
            { id: "season-spring", name: "Весна", desc: "Seasonal-частицы" },
            { id: "season-summer", name: "Лето", desc: "Яркая атмосфера" },
            { id: "season-autumn", name: "Осень", desc: "Осенние частицы" }
          ]
        },
        {
          name: "Particles",
          modules: [
            { id: "particle-density", name: "Density", desc: "Плотность частиц", type: "slider", min: 0, max: 100, step: 1, value: 60, unit: "%" },
            { id: "snow-trails", name: "Snow Trails", desc: "Следы на снегу" }
          ]
        }
      ]
    },
    {
      id: "utility",
      name: "Утилиты",
      sections: [
        {
          name: "Клиент",
          modules: [
            { id: "friends", name: "Friends", desc: "Shift + Tab", key: "T" },
            { id: "workshop", name: "Workshop", desc: "Моды и паки" },
            { id: "hud", name: "HUD", desc: "Интерфейс клиента" },
            { id: "configs", name: "Configs", desc: "Сохранение настроек" }
          ]
        }
      ]
    },
    {
      id: "events",
      name: "События",
      sections: [
        {
          name: "Event modules",
          modules: [
            { id: "event-auto-tag", name: "Event Auto Tag", desc: "Теги + FriendBook" },
            { id: "event-totem-pop", name: "Event Totem Pop", desc: "Активация тотема" },
            { id: "event-attack-log", name: "Event Attack Log", desc: "Журнал атак" },
            { id: "event-death-log", name: "Event Death Log", desc: "Журнал смертей" }
          ]
        }
      ]
    },
    {
      id: "account",
      name: "Аккаунт",
      sections: [
        {
          name: "Профиль",
          modules: [
            { id: "menu-show-others", name: "Show on others", desc: "Видимость косметики" },
            { id: "menu-sync", name: "Синхронизация", desc: "Сохранять состояние меню" },
            { id: "menu-presets", name: "Пресеты", desc: "Слоты настроек" }
          ]
        }
      ]
    }
  ];

  /* ---------- demo state ---------- */

  const STORAGE_KEY = "altcc-site-state";
  const PRESETS_KEY = "altcc-site-presets";

  const defaultState = () => {
    const state = {};
    for (const cat of DEMO_CATEGORIES) {
      for (const section of cat.sections) {
        for (const mod of section.modules) {
          if (mod.type === "slider") state[mod.id] = mod.value;
          else if (mod.type === "mode") state[mod.id] = mod.value;
          else state[mod.id] = false;
          if (mod.type !== "slider" && mod.type !== "mode") {
            state[mod.id] = Boolean(mod.on);
          }
        }
      }
    }
    return state;
  };

  let demoState = defaultState();
  let currentUser = null;
  let presets = {};

  const loadPersisted = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) demoState = Object.assign(defaultState(), JSON.parse(raw));
      const userRaw = localStorage.getItem("altcc-site-user");
      if (userRaw) currentUser = JSON.parse(userRaw);
      const presetsRaw = localStorage.getItem(PRESETS_KEY);
      if (presetsRaw) presets = JSON.parse(presetsRaw);
    } catch {
      /* corrupted storage — keep defaults */
    }
  };

  const persist = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(demoState));
      if (currentUser) {
        localStorage.setItem("altcc-site-user", JSON.stringify(currentUser));
      } else {
        localStorage.removeItem("altcc-site-user");
      }
      localStorage.setItem(PRESETS_KEY, JSON.stringify(presets));
    } catch {
      /* storage unavailable (private mode) */
    }
  };

  /* ---------- demo menu rendering ---------- */

  const content = document.getElementById("hvm-content");
  const searchInput = document.getElementById("hvm-search");
  let currentCat = "visuals";

  const moduleById = (id) => {
    for (const cat of DEMO_CATEGORIES) {
      for (const section of cat.sections) {
        const found = section.modules.find((m) => m.id === id);
        if (found) return found;
      }
    }
    return null;
  };

  const renderCategory = (catId, filter = "") => {
    if (!content) return;
    const cat = DEMO_CATEGORIES.find((c) => c.id === catId) || DEMO_CATEGORIES[0];
    currentCat = cat.id;
    const query = filter.trim().toLowerCase();

    const frag = document.createDocumentFragment();

    if (query) {
      const matches = [];
      for (const c of DEMO_CATEGORIES) {
        for (const s of c.sections) {
          for (const m of s.modules) {
            if (m.name.toLowerCase().includes(query) || (m.desc || "").toLowerCase().includes(query)) {
              matches.push({ cat: c.name, section: s.name, mod: m });
            }
          }
        }
      }
      if (!matches.length) {
        const empty = document.createElement("div");
        empty.className = "hvm-empty";
        empty.textContent = "Ничего не найдено";
        frag.appendChild(empty);
      } else {
        const grid = document.createElement("div");
        grid.className = "hvm-grid";
        for (const hit of matches) appendModuleCard(grid, hit.mod, hit.cat);
        frag.appendChild(grid);
        const head = document.createElement("p");
        head.className = "hvm-note muted";
        head.style.margin = "10px 2px 0";
        head.textContent = `Найдено: ${matches.length}`;
        frag.appendChild(head);
        content.replaceChildren(frag);
        return;
      }
      content.replaceChildren(frag);
      return;
    }

    for (const section of cat.sections) {
      const sectionEl = document.createElement("div");
      sectionEl.className = "hvm-section";

      const head = document.createElement("div");
      head.className = "hvm-section-head";
      head.innerHTML = `<span>${section.name}</span>`;
      sectionEl.appendChild(head);

      const grid = document.createElement("div");
      grid.className = "hvm-grid";

      for (const mod of section.modules) {
        appendModuleCard(grid, mod, cat.name);
      }

      sectionEl.appendChild(grid);
      frag.appendChild(sectionEl);
    }

    content.replaceChildren(frag);
  };

  const appendModuleCard = (grid, mod, catName) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "hvm-card";
    card.dataset.module = mod.id;

    const name = document.createElement("span");
    name.className = "hvm-card-name";
    name.textContent = catName ? `${mod.name}` : mod.name;

    const desc = document.createElement("span");
    desc.className = "hvm-card-desc";
    desc.textContent = catName ? `${catName} · ${mod.desc || ""}` : (mod.desc || "");

    card.appendChild(name);
    card.appendChild(desc);

    if (mod.type === "slider") {
      card.classList.add("hvm-set--slider");
      const value = document.createElement("span");
      value.className = "hvm-slider-value";
      value.textContent = `${demoState[mod.id]}${mod.unit || ""}`;
      card.appendChild(value);

      const track = document.createElement("span");
      track.className = "hvm-slider-track";
      const fill = document.createElement("span");
      fill.className = "hvm-slider-fill";
      const knob = document.createElement("span");
      knob.className = "hvm-slider-knob";
      track.appendChild(fill);
      track.appendChild(knob);
      card.appendChild(track);

      const update = () => {
        const min = mod.min, max = mod.max, val = Number(demoState[mod.id]);
        const pct = ((val - min) / (max - min)) * 100;
        fill.style.width = `${pct}%`;
        knob.style.left = `${pct}%`;
      };
      update();

      const setFromEvent = (clientX) => {
        const rect = track.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        let v = mod.min + ratio * (mod.max - mod.min);
        v = Math.round(v / mod.step) * mod.step;
        v = Number(v.toFixed(4));
        demoState[mod.id] = v;
        value.textContent = `${v}${mod.unit || ""}`;
        update();
        persist();
        syncAccountStats();
      };

      card.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        card.setPointerCapture(event.pointerId);
        card.classList.add("is-drag");
        setFromEvent(event.clientX);

        const move = (e) => setFromEvent(e.clientX);
        const up = () => {
          card.classList.remove("is-drag");
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerup", up);
          card.removeEventListener("pointercancel", up);
        };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerup", up);
        card.addEventListener("pointercancel", up);
      });
    } else if (mod.type === "mode") {
      const key = document.createElement("span");
      key.className = "hvm-key";
      key.textContent = demoState[mod.id] || "—";
      card.appendChild(key);
      card.addEventListener("click", () => {
        const idx = mod.options.indexOf(String(demoState[mod.id]));
        demoState[mod.id] = mod.options[(idx + 1) % mod.options.length];
        key.textContent = demoState[mod.id];
        persist();
        syncAccountStats();
        showToast(`${mod.name}: ${demoState[mod.id]}`);
      });
    } else {
      const toggle = document.createElement("span");
      toggle.className = "hvm-toggle";
      card.appendChild(toggle);

      if (demoState[mod.id]) card.classList.add("is-on");
      card.setAttribute("aria-pressed", String(Boolean(demoState[mod.id])));

      card.addEventListener("click", () => {
        demoState[mod.id] = !demoState[mod.id];
        card.classList.toggle("is-on", demoState[mod.id]);
        card.setAttribute("aria-pressed", String(demoState[mod.id]));
        persist();
        syncAccountStats();
      });
    }

    grid.appendChild(card);
  };

  const setCategory = (catId) => {
    document.querySelectorAll(".hvm-cat").forEach((btn) => {
      const active = btn.dataset.cat === catId;
      btn.classList.toggle("is-current", active);
      btn.setAttribute("aria-selected", String(active));
    });
    if (searchInput) searchInput.value = "";
    renderCategory(catId);
  };

  document.querySelectorAll(".hvm-cat").forEach((btn) => {
    btn.addEventListener("click", () => setCategory(btn.dataset.cat));
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value;
      if (query.trim()) {
        document.querySelectorAll(".hvm-cat").forEach((btn) => {
          btn.classList.remove("is-current");
          btn.setAttribute("aria-selected", "false");
        });
        renderCategory(currentCat, query);
      } else {
        setCategory(currentCat);
      }
    });
  }

  document.querySelectorAll(".hvm-quick").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.quick;
      if (action === "reset") {
        demoState = defaultState();
        presets = {};
        persist();
        renderCategory(currentCat, searchInput ? searchInput.value : "");
        syncAccountStats();
        showToast("Демо сброшено");
        return;
      }
      if (action === "configs") {
        const saved = JSON.stringify(demoState);
        try {
          localStorage.setItem("altcc-site-config", saved);
          showToast("Конфиг сохранён (altcc-site-config)");
        } catch {
          showToast("Не удалось сохранить конфиг");
        }
        return;
      }
      if (action === "presets") {
        const name = `Пресет ${new Date().toLocaleTimeString("ru-RU")}`;
        presets[name] = Object.assign({}, demoState);
        persist();
        syncAccountStats();
        showToast(`${name} сохранён`);
        return;
      }
      if (action === "theme") {
        const palette = ["#9747ff", "#61d5ff", "#ff60a8", "#4ade80", "#ffd479"];
        const next = palette[(palette.indexOf(getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()) + 1) % palette.length];
        document.documentElement.style.setProperty("--accent", next);
        showToast(`Акцент: ${next}`);
      }
    });
  });

  /* ---------- accounts (client-side, localStorage) ---------- */

  const guestView = document.getElementById("account-guest");
  const userView = document.getElementById("account-user");
  const accountForm = document.getElementById("account-form");
  const accountName = document.getElementById("account-name");
  const githubButton = document.getElementById("account-github");
  const display = document.getElementById("account-display");
  const sub = document.getElementById("account-sub");
  const avatar = document.getElementById("account-avatar");
  const profileLink = document.getElementById("account-profile-link");
  const statModules = document.getElementById("stat-modules");
  const statPresets = document.getElementById("stat-presets");
  const statSync = document.getElementById("stat-sync");
  const logoutButton = document.getElementById("account-logout");

  const enabledCount = () => Object.values(demoState).filter(Boolean).length;

  const syncAccountStats = () => {
    if (!statModules) return;
    statModules.textContent = String(enabledCount());
    statPresets.textContent = String(Object.keys(presets).length);
    statSync.textContent = currentUser ? `${currentUser.name} · localStorage` : "localStorage";
  };

  const renderAccount = () => {
    if (!guestView || !userView) return;
    const isGuest = !currentUser;
    guestView.hidden = !isGuest;
    userView.hidden = isGuest;

    if (currentUser) {
      display.textContent = currentUser.name;
      sub.textContent = currentUser.github
        ? "GitHub-профиль · данные в localStorage"
        : "Локальный профиль · данные в localStorage";
      avatar.textContent = currentUser.name.slice(0, 1).toUpperCase();
      profileLink.href = currentUser.github
        ? `https://github.com/${encodeURIComponent(currentUser.name)}`
        : "https://github.com/alekaaa467";
    }
    syncAccountStats();
  };

  if (accountForm) {
    accountForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = (accountName.value || "").trim();
      if (!name) return;
      const isGithubStyle = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/.test(name);
      currentUser = { name, github: isGithubStyle, since: Date.now() };
      persist();
      renderAccount();
      showToast(`Добро пожаловать, ${name}!`);
    });
  }

  if (githubButton) {
    githubButton.addEventListener("click", () => {
      currentUser = { name: "alekaaa467", github: true, since: Date.now() };
      persist();
      renderAccount();
      showToast("Вход через GitHub (локально)");
    });
  }

  if (logoutButton) {
    logoutButton.addEventListener("click", () => {
      currentUser = null;
      persist();
      renderAccount();
      showToast("Вы вышли из аккаунта");
    });
  }

  /* ---------- boot ---------- */

  loadPersisted();
  renderCategory("visuals");
  renderAccount();
})();
