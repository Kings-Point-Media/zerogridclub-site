(function () {
  "use strict";

  // Homepage topic filters + search
  var filterButtons = document.querySelectorAll("[data-filter]");
  var searchInput = document.querySelector("[data-search]");
  var cards = document.querySelectorAll("[data-article-card]");
  var emptyMsg = document.querySelector("[data-empty-state]");
  var activeTag = "all";

  function applyFeedFilter() {
    if (!cards.length) return;
    var q = (searchInput ? searchInput.value : "").trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var tag = card.getAttribute("data-tag") || "";
      var haystack = (card.textContent || "").toLowerCase();
      var tagOk = activeTag === "all" || tag === activeTag;
      var queryOk = !q || haystack.indexOf(q) !== -1;
      var show = tagOk && queryOk;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (emptyMsg) emptyMsg.hidden = visible > 0;
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeTag = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      applyFeedFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFeedFilter);
  }

  // 4-Question Interactive Zero-Grid Kit Builder
  var form = document.querySelector("[data-kit-form]");
  if (!form) return;

  var outTitle = document.querySelector("[data-kit-title]");
  var outTotal = document.querySelector("[data-kit-total]");
  var outList = document.querySelector("[data-kit-items]");
  var outLimits = document.querySelector("[data-kit-limits]");

  function buildKit() {
    var env = (form.querySelector('input[name="env"]:checked') || {}).value || "city";
    var goal = (form.querySelector('input[name="goal"]:checked') || {}).value || "comms";
    var budget = (form.querySelector('input[name="budget"]:checked') || {}).value || "starter";
    var comfort = (form.querySelector('input[name="comfort"]:checked') || {}).value || "ready";

    var items = [];
    var limits = [];

    // 1. Radio pick
    if (goal === "comms" || goal === "full") {
      if (comfort === "ready") {
        items.push({
          name: "SenseCAP T1000-E (2-pack recommended)",
          price: budget === "starter" ? 40 : 80,
          note: "Credit-card IP65 LoRa tracker with GPS and low-power nRF52 chip. Ships ready to pair with your phone."
        });
      } else {
        items.push({
          name: "Heltec WiFi LoRa 32 V3/V4 + 3D case",
          price: budget === "starter" ? 26 : 52,
          note: "Flashable 915 MHz (US) / 868 MHz (EU) board with OLED screen. Great for learning mesh settings."
        });
      }
      if (env === "cabin" || env === "backcountry") {
        items.push({
          name: "5.8 dBi fiberglass outdoor antenna + short coax",
          price: 38,
          note: "Height beats transmit power on 915 MHz. Mounting above the roofline extends range from blocks to miles."
        });
      }
      limits.push("LoRa mesh sends short text and GPS pins only — no voice calls, no video, and no web browsing.");
      limits.push("A single radio cannot reach anyone unless a second person or local community node is within line-of-sight.");
    }

    // 2. Offline storage pick
    if (goal === "storage" || goal === "full") {
      if (budget === "starter") {
        items.push({
          name: "256 GB high-endurance USB-C / microSD archive",
          price: 28,
          note: "Holds offline Wikipedia (ZIM), regional OpenStreetMap maps, family documents, and PDF manuals."
        });
      } else {
        items.push({
          name: "2 TB rugged encrypted portable SSD (IP65)",
          price: 135,
          note: "Fast local backup for family photos, tax/ID records, offline docs, and local archives without monthly cloud rent."
        });
      }
      items.push({
        name: "Offline software pack (Kiwix + Organic Maps + local encrypted sync)",
        price: 0,
        note: "Test opening every archive in Airplane Mode before you ever rely on it."
      });
      limits.push("One drive in one drawer is not a backup — keep a second encrypted copy at a relative's house or grab-bag.");
    }

    // 3. Power pick
    if (goal === "power" || goal === "full" || budget === "pro") {
      if (env === "city" || budget === "starter") {
        items.push({
          name: "20,000 mAh LiFePO4 / PD power bank",
          price: 45,
          note: "Tops up phones and low-power mesh nodes for 4–6 days without noise or fuel."
        });
      } else {
        items.push({
          name: "300 Wh LiFePO4 portable power station + 60 W folding solar panel",
          price: 230,
          note: "Keeps radios, laptops, routers, and headlamps running across multi-day outages."
        });
      }
      limits.push("Small folding solar panels drop to 15–25% rated output under overcast winter skies — size battery capacity first.");
    }

    // Extra honest constraint by environment
    if (env === "city") {
      limits.push("Reinforced concrete and low-E apartment glass cut 915 MHz signal sharply — test from a window or balcony.");
    } else if (env === "van") {
      limits.push("A metal van roof shields internal antennas; use a magnetic-mount exterior whip when parked.");
    } else if (env === "cabin") {
      limits.push("Store spare lithium batteries indoors above freezing; cold-charging lithium cells permanently damages them.");
    } else {
      limits.push("In steep valleys without repeaters, mesh radios only work ridge-to-ridge — carry a dedicated satellite SOS beacon for life-safety emergencies.");
    }

    var total = items.reduce(function (sum, it) {
      return sum + it.price;
    }, 0);

    var envNames = {
      city: "Apartment & City Kit",
      van: "Road & Van Kit",
      cabin: "Cabin & Homestead Kit",
      backcountry: "Backcountry Trail Kit"
    };

    outTitle.textContent = envNames[env] || "Your Zero-Grid Kit";
    outTotal.textContent = total === 0 ? "$0" : "~$" + total;

    outList.innerHTML = "";
    items.forEach(function (it) {
      var li = document.createElement("li");
      var top = document.createElement("div");
      top.className = "kit-item-top";
      var nm = document.createElement("span");
      nm.textContent = it.name;
      var pr = document.createElement("span");
      pr.textContent = it.price === 0 ? "$0" : "~$" + it.price;
      top.appendChild(nm);
      top.appendChild(pr);
      var note = document.createElement("p");
      note.className = "kit-item-note";
      note.textContent = it.note;
      li.appendChild(top);
      li.appendChild(note);
      outList.appendChild(li);
    });

    outLimits.innerHTML = "";
    limits.forEach(function (txt) {
      var li = document.createElement("li");
      li.textContent = txt;
      outLimits.appendChild(li);
    });
  }

  form.addEventListener("change", buildKit);
  buildKit();
})();
