const STORAGE_KEY = "collectorbase:v2:user-state";

const EMBEDDED_CATALOG = [
  {
    "id": "baseball-cards.topps.1989",
    "label": "1989 Topps Baseball",
    "type": "baseball-cards",
    "collection": "Baseball Cards",
    "brand": "Topps",
    "year": "1989",
    "path": [
      "Baseball Cards",
      "Topps",
      "1989"
    ],
    "file": "data/baseball-cards/topps/1989.json"
  },
  {
    "id": "baseball-cards.topps.1990",
    "label": "1990 Topps Baseball",
    "type": "baseball-cards",
    "collection": "Baseball Cards",
    "brand": "Topps",
    "year": "1990",
    "path": [
      "Baseball Cards",
      "Topps",
      "1990"
    ],
    "file": "data/baseball-cards/topps/1990.json"
  },
  {
    "id": "video-games.dreamcast.usa-releases",
    "label": "Sega Dreamcast USA Releases",
    "type": "video-games",
    "collection": "Video Games",
    "platform": "Dreamcast",
    "region": "USA",
    "path": [
      "Video Games",
      "Dreamcast",
      "USA Releases"
    ],
    "file": "data/video-games/dreamcast/usa-releases.json"
  }
];

const EMBEDDED_DATASETS = {
  "baseball-cards.topps.1989": {
    "id": "baseball-cards.topps.1989",
    "label": "1989 Topps Baseball",
    "type": "baseball-cards",
    "description": "Sample Baseball Cards dataset. Add more brand/year JSON files under data/baseball-cards/{brand}/{year}.json and register them in data/collections.json.",
    "path": {
      "collection": "Baseball Cards",
      "brand": "Topps",
      "year": "1989"
    },
    "fields": [
      {
        "key": "number",
        "label": "#"
      },
      {
        "key": "name",
        "label": "Card"
      },
      {
        "key": "variation",
        "label": "Variation"
      },
      {
        "key": "team",
        "label": "Team"
      },
      {
        "key": "position",
        "label": "Pos."
      }
    ],
    "filters": [
      {
        "key": "team",
        "label": "Team"
      },
      {
        "key": "variation",
        "label": "Variation"
      },
      {
        "key": "position",
        "label": "Position"
      }
    ],
    "items": [
      {
        "id": "1989-topps-001-base",
        "number": "1",
        "name": "George Bell",
        "variation": "Base",
        "team": "Toronto Blue Jays",
        "position": "OF",
        "keywords": [
          "george bell",
          "blue jays",
          "topps",
          "1989",
          "baseball",
          "base card"
        ],
        "image": "",
        "notes": "Sample item."
      },
      {
        "id": "1989-topps-001-tiffany",
        "number": "1",
        "name": "George Bell",
        "variation": "Tiffany",
        "team": "Toronto Blue Jays",
        "position": "OF",
        "keywords": [
          "george bell",
          "blue jays",
          "topps",
          "1989",
          "baseball",
          "tiffany",
          "parallel"
        ],
        "image": "",
        "notes": "Sample variation item."
      },
      {
        "id": "1989-topps-200-base",
        "number": "200",
        "name": "Wade Boggs",
        "variation": "Base",
        "team": "Boston Red Sox",
        "position": "3B",
        "keywords": [
          "wade boggs",
          "red sox",
          "topps",
          "1989",
          "baseball"
        ],
        "image": "",
        "notes": ""
      },
      {
        "id": "1989-topps-220-base",
        "number": "220",
        "name": "Roger Clemens",
        "variation": "Base",
        "team": "Boston Red Sox",
        "position": "P",
        "keywords": [
          "roger clemens",
          "red sox",
          "pitcher",
          "topps",
          "1989",
          "baseball"
        ],
        "image": "",
        "notes": ""
      },
      {
        "id": "1989-topps-250-base",
        "number": "250",
        "name": "Cal Ripken Jr.",
        "variation": "Base",
        "team": "Baltimore Orioles",
        "position": "SS",
        "keywords": [
          "cal ripken",
          "ripken jr",
          "orioles",
          "topps",
          "1989",
          "baseball"
        ],
        "image": "",
        "notes": ""
      },
      {
        "id": "1989-topps-343-base",
        "number": "343",
        "name": "Gary Sheffield",
        "variation": "Future Stars",
        "team": "Milwaukee Brewers",
        "position": "SS",
        "keywords": [
          "gary sheffield",
          "future stars",
          "brewers",
          "rookie",
          "topps",
          "1989",
          "baseball"
        ],
        "image": "",
        "notes": ""
      },
      {
        "id": "1989-topps-380-base",
        "number": "380",
        "name": "Don Mattingly",
        "variation": "Base",
        "team": "New York Yankees",
        "position": "1B",
        "keywords": [
          "don mattingly",
          "yankees",
          "topps",
          "1989",
          "baseball"
        ],
        "image": "",
        "notes": ""
      },
      {
        "id": "1989-topps-382-base",
        "number": "382",
        "name": "John Smoltz",
        "variation": "Base",
        "team": "Atlanta Braves",
        "position": "P",
        "keywords": [
          "john smoltz",
          "braves",
          "rookie",
          "pitcher",
          "topps",
          "1989",
          "baseball"
        ],
        "image": "",
        "notes": ""
      },
      {
        "id": "1989-topps-647-base",
        "number": "647",
        "name": "Randy Johnson",
        "variation": "Base",
        "team": "Montreal Expos",
        "position": "P",
        "keywords": [
          "randy johnson",
          "expos",
          "rookie",
          "pitcher",
          "topps",
          "1989",
          "baseball"
        ],
        "image": "",
        "notes": ""
      },
      {
        "id": "1989-topps-647-tiffany",
        "number": "647",
        "name": "Randy Johnson",
        "variation": "Tiffany",
        "team": "Montreal Expos",
        "position": "P",
        "keywords": [
          "randy johnson",
          "expos",
          "rookie",
          "pitcher",
          "topps",
          "1989",
          "baseball",
          "tiffany",
          "parallel"
        ],
        "image": "",
        "notes": ""
      }
    ]
  },
  "baseball-cards.topps.1990": {
    "id": "baseball-cards.topps.1990",
    "label": "1990 Topps Baseball",
    "type": "baseball-cards",
    "description": "Tiny sample second dataset to show how multiple brand/year JSON files appear under Baseball Cards.",
    "path": {
      "collection": "Baseball Cards",
      "brand": "Topps",
      "year": "1990"
    },
    "fields": [
      {
        "key": "number",
        "label": "#"
      },
      {
        "key": "name",
        "label": "Card"
      },
      {
        "key": "variation",
        "label": "Variation"
      },
      {
        "key": "team",
        "label": "Team"
      },
      {
        "key": "position",
        "label": "Pos."
      }
    ],
    "filters": [
      {
        "key": "team",
        "label": "Team"
      },
      {
        "key": "variation",
        "label": "Variation"
      },
      {
        "key": "position",
        "label": "Position"
      }
    ],
    "items": [
      {
        "id": "1990-topps-001-base",
        "number": "1",
        "name": "Nolan Ryan",
        "variation": "Base",
        "team": "Texas Rangers",
        "position": "P",
        "keywords": [
          "nolan ryan",
          "rangers",
          "topps",
          "1990",
          "baseball"
        ],
        "image": "",
        "notes": "Sample item."
      },
      {
        "id": "1990-topps-336-base",
        "number": "336",
        "name": "Ken Griffey Jr.",
        "variation": "Base",
        "team": "Seattle Mariners",
        "position": "OF",
        "keywords": [
          "ken griffey jr",
          "griffey",
          "mariners",
          "topps",
          "1990",
          "baseball"
        ],
        "image": "",
        "notes": "Sample item."
      },
      {
        "id": "1990-topps-414-error",
        "number": "414",
        "name": "Frank Thomas",
        "variation": "Name on front",
        "team": "Chicago White Sox",
        "position": "1B",
        "keywords": [
          "frank thomas",
          "white sox",
          "topps",
          "1990",
          "rookie",
          "variation"
        ],
        "image": "",
        "notes": "Sample variation placeholder."
      }
    ]
  },
  "video-games.dreamcast.usa-releases": {
    "id": "video-games.dreamcast.usa-releases",
    "label": "Sega Dreamcast USA Releases",
    "type": "video-games",
    "description": "Demo video game dataset showing that the same app works for non-card collections too.",
    "path": {
      "collection": "Video Games",
      "platform": "Sega Dreamcast",
      "region": "USA Releases"
    },
    "fields": [
      {
        "key": "name",
        "label": "Game"
      },
      {
        "key": "publisher",
        "label": "Publisher"
      },
      {
        "key": "year",
        "label": "Year"
      },
      {
        "key": "genre",
        "label": "Genre"
      },
      {
        "key": "variant",
        "label": "Variant"
      }
    ],
    "filters": [
      {
        "key": "publisher",
        "label": "Publisher"
      },
      {
        "key": "year",
        "label": "Year"
      },
      {
        "key": "genre",
        "label": "Genre"
      },
      {
        "key": "variant",
        "label": "Variant"
      }
    ],
    "items": [
      {
        "id": "dreamcast-usa-sonic-adventure-cib",
        "name": "Sonic Adventure",
        "publisher": "Sega",
        "year": "1999",
        "genre": "Platformer",
        "variant": "CIB",
        "keywords": [
          "dreamcast",
          "sega",
          "sonic",
          "complete in box",
          "cib",
          "usa"
        ],
        "image": "",
        "notes": "Sample item."
      },
      {
        "id": "dreamcast-usa-crazy-taxi-cib",
        "name": "Crazy Taxi",
        "publisher": "Sega",
        "year": "2000",
        "genre": "Arcade Driving",
        "variant": "CIB",
        "keywords": [
          "dreamcast",
          "sega",
          "crazy taxi",
          "complete in box",
          "cib",
          "usa"
        ],
        "image": "",
        "notes": ""
      },
      {
        "id": "dreamcast-usa-shenmue-cib",
        "name": "Shenmue",
        "publisher": "Sega",
        "year": "2000",
        "genre": "Adventure",
        "variant": "CIB",
        "keywords": [
          "dreamcast",
          "sega",
          "shenmue",
          "complete in box",
          "cib",
          "usa"
        ],
        "image": "",
        "notes": ""
      },
      {
        "id": "dreamcast-usa-nfl-2k-cib",
        "name": "NFL 2K",
        "publisher": "Sega Sports",
        "year": "1999",
        "genre": "Sports",
        "variant": "CIB",
        "keywords": [
          "dreamcast",
          "sega sports",
          "nfl 2k",
          "football",
          "complete in box",
          "cib",
          "usa"
        ],
        "image": "",
        "notes": ""
      },
      {
        "id": "dreamcast-usa-soulcalibur-cib",
        "name": "Soulcalibur",
        "publisher": "Namco",
        "year": "1999",
        "genre": "Fighting",
        "variant": "CIB",
        "keywords": [
          "dreamcast",
          "namco",
          "soulcalibur",
          "fighting",
          "complete in box",
          "cib",
          "usa"
        ],
        "image": "",
        "notes": ""
      }
    ]
  }
};

const statusLabels = {
  "missing": "Missing",
  "owned": "Owned",
  "wishlist": "Wishlist",
  "for-sale": "For sale",
  "traded": "Traded"
};

const els = {
  datasetSelect: document.querySelector("#datasetSelect"),
  datasetCount: document.querySelector("#datasetCount"),
  datasetMeta: document.querySelector("#datasetMeta"),
  loadNotice: document.querySelector("#loadNotice"),
  importDatasetInput: document.querySelector("#importDatasetInput"),
  searchInput: document.querySelector("#searchInput"),
  statusFilter: document.querySelector("#statusFilter"),
  dynamicFilters: document.querySelector("#dynamicFilters"),
  clearFiltersBtn: document.querySelector("#clearFiltersBtn"),
  statsGrid: document.querySelector("#statsGrid"),
  breadcrumbs: document.querySelector("#breadcrumbs"),
  collectionTitle: document.querySelector("#collectionTitle"),
  collectionDescription: document.querySelector("#collectionDescription"),
  resultCount: document.querySelector("#resultCount"),
  itemsTableHead: document.querySelector("#itemsTableHead"),
  itemsTableBody: document.querySelector("#itemsTableBody"),
  tableView: document.querySelector("#tableView"),
  cardView: document.querySelector("#cardView"),
  tableViewBtn: document.querySelector("#tableViewBtn"),
  cardViewBtn: document.querySelector("#cardViewBtn"),
  emptyState: document.querySelector("#emptyState"),
  exportStateBtn: document.querySelector("#exportStateBtn"),
  importStateInput: document.querySelector("#importStateInput"),
  resetStateBtn: document.querySelector("#resetStateBtn"),
  stateControlsTemplate: document.querySelector("#stateControlsTemplate")
};

const app = {
  catalog: [],
  dataset: null,
  userState: loadUserState(),
  importedDatasets: {},
  filters: {},
  view: "table",
  loadMode: "embedded"
};

init().catch(error => {
  console.error(error);
  renderFatalError(error);
});

async function init() {
  app.catalog = await loadCatalog();
  renderDatasetSelect();
  bindEvents();

  const initialDataset = app.catalog[0];
  if (initialDataset) {
    await loadDataset(initialDataset.id);
  }
}

async function loadCatalog() {
  if (window.location.protocol === "file:") {
    app.loadMode = "embedded";
    setLoadNotice("Using built-in sample datasets. Browser security blocks linked JSON files when index.html is opened directly. Use Load Dataset JSON below, or run start-server.bat.", "warning");
    return structuredCloneSafe(EMBEDDED_CATALOG);
  }

  try {
    const catalog = await fetchJson("data/collections.json");
    app.loadMode = "server";
    setLoadNotice("Loaded data/collections.json. You are running through a local/static server, so linked JSON files can load normally.", "success");
    return catalog;
  } catch (error) {
    app.loadMode = "embedded";
    setLoadNotice("Could not load data/collections.json, so the built-in sample datasets are being used. You can still use Load Dataset JSON below.", "warning");
    return structuredCloneSafe(EMBEDDED_CATALOG);
  }
}

function bindEvents() {
  els.datasetSelect.addEventListener("change", async event => {
    await loadDataset(event.target.value);
  });

  els.importDatasetInput.addEventListener("change", importDatasetFiles);

  els.searchInput.addEventListener("input", render);
  els.statusFilter.addEventListener("change", render);

  els.clearFiltersBtn.addEventListener("click", () => {
    els.searchInput.value = "";
    els.statusFilter.value = "all";
    app.filters = {};
    renderDynamicFilters();
    render();
  });

  els.tableViewBtn.addEventListener("click", () => setView("table"));
  els.cardViewBtn.addEventListener("click", () => setView("cards"));

  els.exportStateBtn.addEventListener("click", exportUserState);
  els.importStateInput.addEventListener("change", importUserState);

  els.resetStateBtn.addEventListener("click", () => {
    const confirmed = window.confirm("Reset all owned/wishlist/status data stored in this browser?");
    if (!confirmed) return;
    app.userState = {};
    saveUserState();
    render();
  });
}

async function loadDataset(datasetId) {
  const meta = app.catalog.find(entry => entry.id === datasetId);
  if (!meta) return;

  let dataset;

  if (app.importedDatasets[datasetId]) {
    dataset = structuredCloneSafe(app.importedDatasets[datasetId]);
  } else if (app.loadMode === "server" && meta.file) {
    try {
      dataset = await fetchJson(meta.file);
    } catch (error) {
      if (EMBEDDED_DATASETS[datasetId]) {
        dataset = structuredCloneSafe(EMBEDDED_DATASETS[datasetId]);
        setLoadNotice(`Could not fetch ${meta.file}, so the built-in fallback copy loaded instead.`, "warning");
      } else {
        throw error;
      }
    }
  } else if (EMBEDDED_DATASETS[datasetId]) {
    dataset = structuredCloneSafe(EMBEDDED_DATASETS[datasetId]);
  } else if (meta.file) {
    throw new Error(`This dataset points to ${meta.file}, but linked JSON files cannot be read when index.html is opened directly. Run start-server.bat or use Load Dataset JSON.`);
  } else {
    throw new Error(`Could not find dataset ${datasetId}.`);
  }

  app.dataset = prepareDataset(dataset, meta);
  app.filters = {};
  els.searchInput.value = "";
  els.statusFilter.value = "all";

  renderDynamicFilters();
  render();
}

async function fetchJson(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Could not load ${url}.`);
  }
  return response.json();
}

function prepareDataset(dataset, meta = null) {
  if (!dataset || typeof dataset !== "object" || Array.isArray(dataset)) {
    throw new Error("Dataset JSON must be an object.");
  }

  if (!dataset.id) dataset.id = meta?.id || makeId(dataset.label || "imported-dataset");
  if (!dataset.label) dataset.label = meta?.label || dataset.id;
  if (!Array.isArray(dataset.items)) dataset.items = [];
  if (!dataset.path && meta?.path) dataset.path = meta.path;

  dataset.catalogMeta = meta;
  dataset.items = dataset.items.map(item => {
    const normalized = { ...item };
    if (!normalized.id) normalized.id = makeId([dataset.id, normalized.number, normalized.name, normalized.variation].filter(Boolean).join("-"));
    return {
      ...normalized,
      _search: buildSearchText(normalized, dataset)
    };
  });

  return dataset;
}

async function importDatasetFiles(event) {
  const files = [...(event.target.files || [])];
  if (!files.length) return;

  let lastImportedId = null;
  const failed = [];

  for (const file of files) {
    try {
      const text = await file.text();
      const dataset = prepareDataset(JSON.parse(text));
      app.importedDatasets[dataset.id] = dataset;
      addOrReplaceCatalogEntry(dataset, file.name);
      lastImportedId = dataset.id;
    } catch (error) {
      failed.push(`${file.name}: ${error.message}`);
    }
  }

  renderDatasetSelect();

  if (lastImportedId) {
    await loadDataset(lastImportedId);
    setLoadNotice(`Loaded ${files.length - failed.length} dataset file(s) from your computer.`, failed.length ? "warning" : "success");
  }

  if (failed.length) {
    alert(`Some dataset files could not be loaded:\n\n${failed.join("\n")}`);
  }

  event.target.value = "";
}

function addOrReplaceCatalogEntry(dataset, filename) {
  const path = getPathEntries(dataset.path);
  const entry = {
    id: dataset.id,
    label: dataset.label,
    type: dataset.type || "custom",
    collection: path[0] || dataset.type || "Collection",
    path,
    file: null,
    source: `Imported: ${filename}`
  };

  const existingIndex = app.catalog.findIndex(item => item.id === entry.id);
  if (existingIndex >= 0) {
    app.catalog[existingIndex] = entry;
  } else {
    app.catalog.push(entry);
  }
}

function renderDatasetSelect() {
  els.datasetSelect.innerHTML = app.catalog.map(entry => {
    const path = getPathEntries(entry.path).length ? getPathEntries(entry.path).join(" > ") : entry.label;
    const sourceLabel = entry.source ? ` (${entry.source})` : "";
    return `<option value="${escapeHtml(entry.id)}">${escapeHtml(path || entry.label)}${escapeHtml(sourceLabel)}</option>`;
  }).join("");

  els.datasetCount.textContent = app.catalog.length.toString();
}

function renderDynamicFilters() {
  if (!app.dataset?.filters?.length) {
    els.dynamicFilters.innerHTML = "";
    return;
  }

  els.dynamicFilters.innerHTML = app.dataset.filters.map(filter => {
    const values = getUniqueValues(filter.key);
    const options = ["<option value=\"all\">All</option>", ...values.map(value => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`)].join("");

    return `
      <label class="field-label" for="filter-${escapeHtml(filter.key)}">${escapeHtml(filter.label)}</label>
      <select class="select dynamic-filter" id="filter-${escapeHtml(filter.key)}" data-filter-key="${escapeHtml(filter.key)}">
        ${options}
      </select>
    `;
  }).join("");

  els.dynamicFilters.querySelectorAll(".dynamic-filter").forEach(select => {
    const key = select.dataset.filterKey;
    select.value = app.filters[key] || "all";
    select.addEventListener("change", event => {
      const value = event.target.value;
      if (value === "all") {
        delete app.filters[key];
      } else {
        app.filters[key] = value;
      }
      render();
    });
  });
}

function render() {
  if (!app.dataset) return;

  const items = getFilteredItems();
  renderMeta();
  renderStats(items);
  renderTable(items);
  renderCards(items);

  els.resultCount.textContent = items.length.toString();
  els.emptyState.classList.toggle("hidden", items.length > 0);
  els.tableView.classList.toggle("hidden", app.view !== "table" || items.length === 0);
  els.cardView.classList.toggle("hidden", app.view !== "cards" || items.length === 0);
}

function renderMeta() {
  const dataset = app.dataset;
  const pathEntries = getPathEntries(dataset.path);

  els.datasetSelect.value = dataset.id;
  els.collectionTitle.textContent = dataset.label;
  els.collectionDescription.textContent = dataset.description || "";

  const source = dataset.catalogMeta?.file
    ? `<br><span class="muted">${escapeHtml(dataset.catalogMeta.file)}</span>`
    : dataset.catalogMeta?.source
      ? `<br><span class="muted">${escapeHtml(dataset.catalogMeta.source)}</span>`
      : "";

  els.datasetMeta.innerHTML = `
    <strong>${escapeHtml(dataset.label)}</strong><br>
    ${escapeHtml(pathEntries.join(" > "))}<br>
    ${dataset.items.length} total items
    ${source}
  `;

  els.breadcrumbs.innerHTML = pathEntries.map(part => `<span>${escapeHtml(part)}</span>`).join("");
}

function renderStats(filteredItems) {
  const allItems = app.dataset.items;
  const counts = {
    total: allItems.length,
    visible: filteredItems.length,
    owned: 0,
    missing: 0,
    wishlist: 0,
    completion: 0
  };

  allItems.forEach(item => {
    const status = getItemState(item).status;
    if (counts[status] !== undefined) counts[status] += 1;
  });

  counts.completion = counts.total ? Math.round((counts.owned / counts.total) * 100) : 0;

  els.statsGrid.innerHTML = `
    <div class="stat"><strong>${counts.total}</strong><span>Total</span></div>
    <div class="stat"><strong>${counts.visible}</strong><span>Visible</span></div>
    <div class="stat"><strong>${counts.owned}</strong><span>Owned</span></div>
    <div class="stat"><strong>${counts.missing}</strong><span>Missing</span></div>
    <div class="stat"><strong>${counts.wishlist}</strong><span>Wishlist</span></div>
    <div class="stat"><strong>${counts.completion}%</strong><span>Complete</span></div>
  `;
}

function renderTable(items) {
  const fields = getDisplayFields();

  els.itemsTableHead.innerHTML = `
    <tr>
      ${fields.map(field => `<th>${escapeHtml(field.label)}</th>`).join("")}
      <th>Status</th>
      <th>Owned data</th>
    </tr>
  `;

  els.itemsTableBody.innerHTML = "";

  items.forEach(item => {
    const row = document.createElement("tr");
    const state = getItemState(item);

    fields.forEach(field => {
      const cell = document.createElement("td");
      if (field.key === "name") {
        cell.innerHTML = `
          <div class="item-title">
            <strong>${escapeHtml(item.name || "Untitled")}</strong>
            <small>${escapeHtml(item.id)}</small>
          </div>
        `;
      } else {
        cell.textContent = formatValue(item[field.key]);
      }
      row.append(cell);
    });

    const statusCell = document.createElement("td");
    statusCell.innerHTML = `<span class="status-pill" data-status="${escapeHtml(state.status)}">${escapeHtml(statusLabels[state.status] || state.status)}</span>`;
    row.append(statusCell);

    const controlsCell = document.createElement("td");
    controlsCell.append(createStateControls(item));
    row.append(controlsCell);

    els.itemsTableBody.append(row);
  });
}

function renderCards(items) {
  const fields = getDisplayFields().filter(field => field.key !== "name");
  els.cardView.innerHTML = "";

  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "card";
    const state = getItemState(item);

    const imageHtml = item.image
      ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name || "Collection item")}">`
      : `<span>No image yet</span>`;

    card.innerHTML = `
      <div class="card-media">${imageHtml}</div>
      <div>
        <span class="status-pill" data-status="${escapeHtml(state.status)}">${escapeHtml(statusLabels[state.status] || state.status)}</span>
        <h3>${escapeHtml(item.name || "Untitled")}</h3>
        <p class="muted">${escapeHtml(item.id)}</p>
      </div>
      <dl>
        ${fields.map(field => `
          <dt>${escapeHtml(field.label)}</dt>
          <dd>${escapeHtml(formatValue(item[field.key]))}</dd>
        `).join("")}
      </dl>
    `;

    card.append(createStateControls(item));
    els.cardView.append(card);
  });
}

function createStateControls(item) {
  const fragment = els.stateControlsTemplate.content.cloneNode(true);
  const controls = fragment.querySelector(".state-controls");
  const state = getItemState(item);

  const statusSelect = controls.querySelector(".status-select");
  const quantityInput = controls.querySelector(".quantity-input");
  const conditionInput = controls.querySelector(".condition-input");
  const notesInput = controls.querySelector(".notes-input");

  statusSelect.value = state.status;
  quantityInput.value = state.quantity;
  conditionInput.value = state.condition || "";
  notesInput.value = state.notes || "";

  statusSelect.addEventListener("change", () => updateItemState(item, { status: statusSelect.value }));
  quantityInput.addEventListener("change", () => updateItemState(item, { quantity: Number(quantityInput.value || 0) }));
  conditionInput.addEventListener("change", () => updateItemState(item, { condition: conditionInput.value.trim() }));
  notesInput.addEventListener("change", () => updateItemState(item, { notes: notesInput.value.trim() }));

  return controls;
}

function updateItemState(item, patch) {
  const key = makeStateKey(item);
  const current = getItemState(item);
  app.userState[key] = { ...current, ...patch, updatedAt: new Date().toISOString() };

  if (app.userState[key].status === "missing" && !app.userState[key].condition && !app.userState[key].notes && Number(app.userState[key].quantity) === 0) {
    delete app.userState[key];
  }

  saveUserState();
  render();
}

function getFilteredItems() {
  const query = els.searchInput.value.trim().toLowerCase();
  const queryTerms = query ? query.split(/\s+/).filter(Boolean) : [];
  const status = els.statusFilter.value;

  return app.dataset.items.filter(item => {
    if (queryTerms.length && !queryTerms.every(term => item._search.includes(term))) {
      return false;
    }

    if (status !== "all" && getItemState(item).status !== status) {
      return false;
    }

    for (const [key, value] of Object.entries(app.filters)) {
      if (normalize(item[key]) !== normalize(value)) return false;
    }

    return true;
  });
}

function buildSearchText(item, dataset) {
  const pathText = getPathEntries(dataset.path).join(" ");
  const itemValues = Object.values(item)
    .flatMap(value => Array.isArray(value) ? value : [value])
    .filter(value => typeof value === "string" || typeof value === "number")
    .join(" ");

  return [dataset.label, dataset.type, pathText, itemValues].join(" ").toLowerCase();
}

function getDisplayFields() {
  if (app.dataset?.fields?.length) return app.dataset.fields;

  return [
    { key: "number", label: "#" },
    { key: "name", label: "Name" },
    { key: "variation", label: "Variation" }
  ];
}

function getUniqueValues(key) {
  return [...new Set(app.dataset.items.map(item => item[key]).filter(Boolean).map(String))]
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

function getItemState(item) {
  const saved = app.userState[makeStateKey(item)] || {};
  return {
    status: saved.status || "missing",
    quantity: Number(saved.quantity || 0),
    condition: saved.condition || "",
    notes: saved.notes || "",
    updatedAt: saved.updatedAt || ""
  };
}

function makeStateKey(item) {
  return `${app.dataset.id}::${item.id}`;
}

function loadUserState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveUserState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(app.userState, null, 2));
}

function exportUserState() {
  const exportData = {
    app: "CollectorBase",
    version: 2,
    exportedAt: new Date().toISOString(),
    userState: app.userState
  };

  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `collectorbase-owned-data-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

async function importUserState(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  try {
    const text = await file.text();
    const data = JSON.parse(text);
    const importedState = data.userState || data;

    if (!importedState || typeof importedState !== "object" || Array.isArray(importedState)) {
      throw new Error("Invalid import file.");
    }

    app.userState = { ...app.userState, ...importedState };
    saveUserState();
    render();
    event.target.value = "";
  } catch (error) {
    alert(`Import failed: ${error.message}`);
  }
}

function setView(view) {
  app.view = view;
  els.tableViewBtn.classList.toggle("active", view === "table");
  els.cardViewBtn.classList.toggle("active", view === "cards");
  render();
}

function setLoadNotice(message, type = "info") {
  if (!els.loadNotice) return;
  els.loadNotice.textContent = message;
  els.loadNotice.dataset.type = type;
  els.loadNotice.classList.remove("hidden");
}

function renderFatalError(error) {
  document.body.innerHTML = `
    <main class="empty-state">
      <h1>CollectorBase</h1>
      <h2>Could not load the app data</h2>
      <p>${escapeHtml(error.message)}</p>
      <p>Use <strong>Load Dataset JSON</strong>, or run <code>start-server.bat</code> from the app folder.</p>
    </main>
  `;
}

function getPathEntries(path) {
  if (Array.isArray(path)) return path.filter(Boolean).map(String);
  if (!path || typeof path !== "object") return [];

  const preferredOrder = ["collection", "category", "brand", "publisher", "maker", "platform", "region", "series", "year", "set"];
  const used = new Set();
  const values = [];

  preferredOrder.forEach(key => {
    if (path[key]) {
      values.push(path[key]);
      used.add(key);
    }
  });

  Object.entries(path).forEach(([key, value]) => {
    if (!used.has(key) && value) values.push(value);
  });

  return values.map(String);
}

function structuredCloneSafe(value) {
  if (typeof structuredClone === "function") return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}

function makeId(value) {
  return String(value || "item")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || `item-${Date.now()}`;
}

function normalize(value) {
  return String(value || "").trim().toLowerCase();
}

function formatValue(value) {
  if (Array.isArray(value)) return value.join(", ");
  if (value === undefined || value === null || value === "") return "—";
  return String(value);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
