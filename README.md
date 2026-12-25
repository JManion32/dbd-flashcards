# DBD Flashcards

Flashcards for every Dead by Daylight perk, add-on, offering and status effect. Live at **[dbdflashcards.com](https://dbdflashcards.com)**.

- Study with filters by side, character, item type and rarity
- Browse and search every perk, add-on, offering and status effect
- Works offline once loaded (installable PWA)

## Stack

Vue 3, TypeScript and Vite. There's no backend: the game data is JSON bundled at build time, and every page is pre-rendered to its own HTML file for search engines.

## Layout

```
data/   game data: one JSON file per perk, add-on, offering or status effect, icons in images/
site/   the Vue app
```

## Running it

Needs Node 24.

```sh
cd site
npm install
npm run dev      # dev server, prints its local URL
npm run build    # type-check and build into site/dist
```

From the repo root, after `npm install` in both `site/` and `data/`:

```sh
npm run check      # lint everything and validate the data (what CI runs)
npm run lint-fix   # auto-fix formatting
```

## Editing data

Each file follows `data/validation/schema.json`, and `npm run validate` checks it:

```json
{
    "name": "Agitation",
    "id": "agitation",
    "side": "Killer",
    "type": "Perk",
    "owner": "Trapper",
    "description": [
        { "type": "text", "content": "While carrying a Survivor:" },
        { "type": "list", "items": ["You gain [18%] [Haste].", "Your Terror Radius is [12m] larger."] }
    ],
    "quote": "\"At some point, the excitement of hooking one of us becomes more important than the desire to kill us.\"",
    "version": "10.2.0"
}
```

- `id` matches the file name, the icon name (`images/agitation.webp`) and the page URL (`/perks/agitation`).
- Text in `[brackets]` is highlighted. A bracketed status effect name, like `[Haste]`, also shows that effect's details.
- `version` is the last patch that changed the item.
- The lists of characters, items, rarities and offering categories are in `data/validation/`. Add new ones there first.

## License

MIT, for the source code only. Dead by Daylight and its trademarks, artwork, icons and game content belong to Behaviour Interactive Inc. and aren't covered by the license. See [LICENSE](LICENSE).
