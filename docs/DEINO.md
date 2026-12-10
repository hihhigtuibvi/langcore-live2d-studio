# Deino / 单首龙 — v0.3

Experimental five-layer character pack using the original LangCore Studio UI and engine. Open the local dev server with `?char=deino&mode=manual` or select Deino in the character switcher.

- Independent original-card head, body and tail layers.
- Two newly painted mouth overlays use the original mouth parameters and face mesh transform; original neutral mouth remains on the head texture.
- Compact tail displacement scales with rig size; long-tail tuning is unchanged for spans >= 160px.
- Existing camera and microphone paths can supply mouth parameters. Live camera/audio and visual quality have not yet been tested.
- Eyes are hidden by the fringe; individual limbs and a reconstructed jaw are not yet available.

Run `npm ci`, `npm run check:packs`, `node --test tests/deino-pack.test.mjs`, and `npm run build` before previewing. Test REST/A/I/U/E/O and extreme head poses manually. The source is user-provided Pokémon card art; rights remain with respective owners. Personal learning prototype; no commercial or redistribution permission is asserted.
