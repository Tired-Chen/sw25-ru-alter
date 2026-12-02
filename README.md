# Sword World 2.5 Alter for Foundry VTT v14 (sw25-ru-alter)

[日本語](https://github.com/Tired-Chen/sw25-ru-alter/blob/feature/alter-sheet/README-JA.md) · [Русский](https://github.com/Tired-Chen/sw25-ru-alter/blob/feature/alter-sheet/README-RU.md)

Testing the limits of vibe coding and adapting the character sheet to my group's needs.

An unofficial, fan-made game system that automates Sword World 2.5 play in Foundry Virtual Tabletop (v14): character and monster sheets, dice rolls, combat, spells and effects. The interface is available in English, Russian, Japanese and Korean.

> **Beta.** The system is playable, but it has been tested by one group. Please report bugs: [Issues](https://github.com/Tired-Chen/sw25-ru-alter/issues).

Alter is based on [SW25-ru](https://github.com/IIP0CTOy/sw25-ru), [IIP0CTOy](https://github.com/IIP0CTOy/sw25-ru)'s fork of Jean.N's [sw25-fvtt](https://github.com/jeannjeann/sw25-fvtt) (MIT licence).

## Rights and disclaimer

Sword World 2.5 is © GroupSNE and © KADOKAWA. This is an unofficial fan work, free of charge and not for profit; it is not affiliated with or endorsed by GroupSNE or KADOKAWA.

本作は、「グループＳＮＥ」及び「株式会社ＫＡＤＯＫＡＷＡ」が権利を有する『ソード・ワールド2.0／2.5』の、二次創作です。  
(C)GroupSNE (C)KADOKAWA

The system is not a replacement for the rulebooks. It contains no rulebook text, no setting text, no monster entries, no spell or item descriptions, and no illustrations or maps from the books. You need the rulebooks to play.

## What is included

The automation needs a minimum of game terms to work. The system ships a starter set of 114 entries, created in your world the first time the GM logs in:

| Kind | Entries | What each entry holds |
|---|---|---|
| Classes | 19 | name, class category, experience table (A/B) |
| Skill checks | 43 | name, the class and ability it uses |
| Racial abilities | 22 | name, race, a one-line summary in our own words |
| Enhancer techniques | 30 | name, MP cost, duration, numeric modifier, a one-line summary in our own words |

These entries hold names and numeric values that originate from the rulebooks, plus short summaries written by the maintainer. The program code also contains the names of classes, races, backgrounds and about a hundred abilities, with the rule values the automation needs (for example the dice used for ability scores at character creation).

Also included: sample characters and monsters invented for this project (not taken from the books), and a built-in guide on how to enter your own content.

## What is not included, and how to add it

Weapons, armour, items, spells, talents and monsters are not included. Game masters add them themselves, from rulebooks they own:

- **Item constructor** — forms for weapons, armour, accessories, gear, spells, talents, alchemist evocations and bard songs. Players can use it for their own characters.
- **Monster generator** — type the numbers in, or paste the text of a stat block you have typed or copied yourself; multi-section monsters are supported.
- **ytsheet import** — character and monster sheets that players created on ytsheet can be loaded as JSON.

## What the automation does

- Works out accuracy, evasion, damage and defense from classes, abilities and equipment.
- One-click checks, attacks and spells: cost, roll, the target's save, damage or effect.
- Timed effects that expire by themselves in combat; regeneration and damage over time.
- Class resources: bard rhythm, alchemist cards, Enhancer techniques and others.
- Monsters with several sections, area and line abilities.
- Character creation wizard, rest, growth, loot and a simple shop.

## Installation

To install Sword World 2.5 Alter, open Foundry VTT → Game Systems → Install System and paste the following manifest URL.

```
https://github.com/Tired-Chen/sw25-ru-alter/releases/latest/download/system.json
```

For the Russian interface of Foundry itself, install the `ru-ru` core translation module.

To move a rider and a mount together, you can install the [Rideable](https://foundryvtt.com/packages/rideable) module.

## Credits

- Original system: [Jean.N](https://github.com/jeannjeann) and the sw25-fvtt contributors (kuouvadis, HikariNoTsurugi, keyslock, Airamhh, Ryotai, CC8788).
- Based on the Boilerplate system template.
- Icons: MingCute Icon (https://www.mingcute.com/), Apache License 2.0. © 2025 MingCute Design.
- SW25-ru: IIP0CTOy (https://github.com/IIP0CTOy/sw25-ru)
- Sword World 2.5 Alter — Beato.

## Bugs

Open an [issue](https://github.com/Tired-Chen/sw25-ru-alter/issues) with the Foundry version, client language, steps and console errors (F12). Please do not paste rulebook text.

## Licence

Program code: [MIT](LICENSE.txt). The licence covers the code only, not the Sword World 2.5 game, its terms or its world, which belong to their owners. Exception: the system's own modules (multi-section monsters since 2.4.1-ru.8; the talent and item constructors, smithy, monster generator, character wizard, new sheet and others since 2.4.1-ru.11.3) are under their own licence — all rights reserved: use in your games is free, copying them into other packages is not. The list of files is in [LICENSE-RESERVED.txt](LICENSE-RESERVED.txt).

If you are a rights holder and want something changed or removed, please open an issue or write to the maintainer.
