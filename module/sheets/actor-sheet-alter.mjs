import { SW25CharacterSheetNew } from "./actor-sheet-new.mjs";

export class SW25CharacterSheetAlter extends SW25CharacterSheetNew {
  activateListeners(html) {
    const items = html[0]?.querySelector('.sheet-body > .tab[data-tab="items"]');
    const balances = items?.querySelector('input[name="system.money"]')?.closest(".grid");
    if (balances && !items.querySelector(".alter-custom-notes")) {
      const document = items.ownerDocument;
      const scope = game.system.id;
      balances.classList.add("alter-balances");
      balances.querySelector(".resource-label label .tooltip-text")
        ?.classList.replace("tooltip-text", "alter-money-caption");
      for (const [key, title, iconClass] of [
        ["deposit", "Deposit", "fa-solid fa-building-columns"],
        ["debt", "Debt", "alter-cracked-coin"],
      ]) {
        const counter = document.createElement("label");
        counter.className = "resource-label alter-balance";

        const icon = document.createElement("i");
        icon.className = iconClass;
        icon.setAttribute("aria-hidden", "true");
        const caption = document.createElement("span");
        caption.textContent = game.i18n.localize(`SW25.AlterSheet.${title}`);

        const input = document.createElement("input");
        input.type = "number";
        input.min = "0";
        input.name = `flags.${scope}.${key}`;
        input.dataset.dtype = "Number";
        input.value = this.actor.getFlag(scope, key) ?? 0;
        input.readOnly = !this.isEditable;
        counter.append(icon, caption, input);
        balances.append(counter);
      }

      const notes = document.createElement("details");
      notes.className = "alter-custom-notes";
      notes.open = this._customNotesOpen ?? false;
      notes.addEventListener("toggle", () => { this._customNotesOpen = notes.open; });

      const summary = document.createElement("summary");
      const label = document.createElement("span");
      label.textContent = game.i18n.localize("SW25.AlterSheet.CustomNotes");
      summary.append(label);

      const field = document.createElement("textarea");
      field.name = `flags.${scope}.lootNotes`;
      field.value = this.actor.getFlag(scope, "lootNotes") ?? "";
      field.rows = 6;
      field.readOnly = !this.isEditable;
      field.setAttribute("aria-label", summary.textContent);
      notes.append(summary, field);
      balances.after(notes);
    }

    super.activateListeners(html);
  }
}
