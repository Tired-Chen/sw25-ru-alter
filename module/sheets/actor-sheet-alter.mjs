import { SW25CharacterSheetNew } from "./actor-sheet-new.mjs";

export class SW25CharacterSheetAlter extends SW25CharacterSheetNew {
  activateListeners(html) {
    const items = html[0]?.querySelector('.sheet-body > .tab[data-tab="items"]');
    if (items && !items.querySelector(".alter-custom-notes")) {
      const document = items.ownerDocument;
      const notes = document.createElement("details");
      notes.className = "alter-custom-notes";
      notes.open = this._customNotesOpen ?? false;
      notes.addEventListener("toggle", () => { this._customNotesOpen = notes.open; });

      const summary = document.createElement("summary");
      summary.textContent = game.i18n.localize("SW25.AlterSheet.CustomNotes");

      const field = document.createElement("textarea");
      field.name = `flags.${game.system.id}.lootNotes`;
      field.value = this.actor.getFlag(game.system.id, "lootNotes") ?? "";
      field.rows = 6;
      field.readOnly = !this.isEditable;
      field.setAttribute("aria-label", summary.textContent);
      notes.append(summary, field);
      items.prepend(notes);
    }

    super.activateListeners(html);
  }
}
