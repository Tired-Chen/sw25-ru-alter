/**
 * Define a set of template paths to pre-load
 * Pre-loaded templates are compiled and cached for fast access when rendering
 * @return {Promise}
 */
export const preloadHandlebarsTemplates = async function () {
  return foundry.applications.handlebars.loadTemplates([
    // Actor partials.
    "systems/Sw25-ru-alter/templates/actor/parts/actor-skills.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-checks.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-checkskills.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-battlechecks.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-resources.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-weapons.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-battleweapons.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-armors.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-battlearmors.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-accessories.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-battleaccessories.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-items.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-combatabilities.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-enhancearts.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-magicalsongs.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-ridingtricks.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-alchemytechs.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-phaseareas.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-tactics.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-infusion.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-barbarousskill.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-essenceweave.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-otherfeature.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-raceabilities.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-languages.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-spells.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-spells-sorcerer.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-spells-conjurer.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-spells-wizard.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-spells-priest.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-spells-magitech.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-spells-fairy.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-spells-druid.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-spells-daemon.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-spells-abyssal.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-spells-bibliomancer.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-effects.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-monsterabilities.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-monsterspells.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-monsterskills.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-actions.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-actions-fellow.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-actions-daemon.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-useitems.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-spell-item.hbs",
    "systems/Sw25-ru-alter/templates/actor/parts/actor-bookmark-item.hbs",
    // Item partials
    "systems/Sw25-ru-alter/templates/item/parts/item-customs.hbs",
    "systems/Sw25-ru-alter/templates/item/parts/item-effects.hbs",
    "systems/Sw25-ru-alter/templates/item/parts/item-elements.hbs",
    "systems/Sw25-ru-alter/templates/item/parts/item-usepower.hbs",
    "systems/Sw25-ru-alter/templates/item/parts/item-usedice.hbs",
    // Dialog
    "systems/Sw25-ru-alter/templates/roll/rollreq-dialog.hbs",
    // Helper
    "systems/Sw25-ru-alter/templates/helper/action-marks.hbs",
  ]);
};
