import { SW25ActorSheet } from "./actor-sheet.mjs";

/** Arrange the system's character controls on a tabletop-style record. */
export class SW25CharacterSheetAlter extends SW25ActorSheet {
  static get defaultOptions() {
    const options = super.defaultOptions;
    return {
      ...options,
      classes: [...options.classes, "sw25-alter-sheet"],
      width: 980,
      height: 760,
      tabs: options.tabs.map((tab) =>
        tab.navSelector === ".sheet-tabs"
          ? { ...tab, initial: "battle" }
          : tab
      ),
    };
  }

  async getData(options) {
    const context = await super.getData(options);
    context.alterRecord = true;
    context.lootNotes = this.actor.getFlag(game.system.id, "lootNotes") ?? "";
    context.lootNotesField = `flags.${game.system.id}.lootNotes`;
    return context;
  }

  activateListeners(html) {
    const sheet = html[0]?.querySelector(".sw25pc");
    if (sheet && !sheet.querySelector(":scope > .alter-record")) {
      this._arrangeCharacterRecord(sheet);
    }

    super.activateListeners(html);
  }

  _arrangeCharacterRecord(sheet) {
    const header = sheet.querySelector(":scope > .header");
    const main = sheet.querySelector(":scope > .main");
    const sidebar = sheet.querySelector(":scope > .sidebar");
    if (!header || !main || !sidebar) return;

    const document = sheet.ownerDocument;
    const record = document.createElement("section");
    record.className = "alter-record";
    const profile = document.createElement("div");
    profile.className = "alter-profile";
    const stats = document.createElement("div");
    stats.className = "alter-stats";
    const portrait = header.querySelector(".header__img");
    const combat = header.querySelector(".header__roll");
    const abilities = sidebar.querySelector(".abilities");
    const description = main.querySelector('.tab[data-tab="description"]');
    const check = main.querySelector('.tab[data-tab="check"]');
    const features = main.querySelector('.tab[data-tab="features"]');

    record.append(profile, stats);
    sheet.prepend(record);

    const make = (tag, className) => Object.assign(document.createElement(tag), { className });
    const append = (parent, ...nodes) => parent.append(...nodes.filter(Boolean));
    const experience = check?.querySelector(":scope > .grid");
    const overview = header.querySelector(".header__overview");
    const rank = make("section", "alter-rank");
    const level = header.querySelector(".header__level-container");
    const biography = description?.querySelector(".property-bio");
    const details = make("section", "alter-profile-details");
    const portraitBlock = make("section", "alter-portrait-block");
    const adventure = sidebar.querySelector("#sidebar-adventure");
    const feats = features?.querySelector(".alter-feats");
    const race = features?.querySelector(".alter-race");

    // Move the original controls so their bindings, field names and values are retained.
    if (portrait) {
      portrait.classList.replace("header__img", "alter-portrait");
      portraitBlock.append(portrait);
    }
    append(rank, overview?.querySelector(".header__overview--rank, .header__overview--rank-input"),
      overview?.querySelector(".header__overview--honer"), level);
    append(details, biography, experience,
      description?.querySelector(".alter-soulscars"), combat?.querySelector(".alter-fumbles"));
    portraitBlock.append(rank);
    append(profile, portraitBlock, details, description?.querySelector(".alter-languages"));
    append(stats, header, race, abilities);

    const tables = make("section", "alter-class-checks");
    if (check) {
      const options = make("details", "alter-class-options");
      const caption = document.createElement("summary");
      caption.textContent = game.i18n.localize("SW25.Check");
      options.append(caption);
      check.prepend(options);
      tables.append(check);
    }
    if (adventure) {
      adventure.classList.remove("tab");
      adventure.removeAttribute("id");
      tables.append(adventure);
      sidebar.querySelector('.sidebar-tabs [data-tab="adventure"]')?.remove();
    }
    stats.append(tables);

    if (features && feats) {
      const featureTables = make("section", "alter-feature-tables");
      features.prepend(featureTables);
      const techniques = make("div", "alter-techniques");
      techniques.append(...Array.from(features.children).filter(node => node !== feats && node !== featureTables));
      featureTables.append(feats, techniques);
      features.classList.remove("tab");
      main.querySelector('.sheet-tabs [data-tab="features"]')?.remove();
      stats.append(features);
    }
    append(stats, combat, sidebar);
    this._arrangeAbilityMatrix(abilities, make);
    if (check) {
      check.classList.remove("tab");
      main.querySelector('.sheet-tabs [data-tab="check"]')?.remove();
    }
  }

  _arrangeAbilityMatrix(abilities, make) {
    const matrix = abilities?.querySelector(":scope > .grid");
    if (!matrix) return;

    const cells = Array.from(matrix.children);
    if (cells.length !== 27) return;
    matrix.classList.add("alter-matrix");
    const headings = ["Base", "Correction", "Growth", "Scores", "Modifiers"];
    for (const name of headings.reverse()) {
      const heading = make("div", "alter-matrix-heading");
      heading.textContent = game.i18n.localize(`SW25.AlterSheet.${name}`);
      matrix.prepend(heading);
    }
    for (let index = 0; index < cells.length; index += 9) {
      for (const offset of [1, 5]) {
        const [correction, growth, adjustment, total] = cells.slice(index + offset, index + offset + 4);
        correction.classList.add("alter-correction");
        growth.classList.add("alter-growth");
        adjustment.classList.add("alter-adjustment");
        growth.append(adjustment);
        total.classList.add("alter-total");
        const modifier = total.querySelector(".alter-modifier");
        if (modifier) total.after(modifier);
      }
    }
  }
}

