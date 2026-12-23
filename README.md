# Posecode for Obsidian

Write human movement as text and see it as an animated 3D figure in your notes. It works like Mermaid, but for exercises, stretches, postures, and dance steps.

![A squat rendered in a note](./screenshot.png)

Add a `posecode` code block:

````markdown
```posecode
posecode exercise "Body-weight squat"
  rig humanoid
  pose start = standing

  step "Descend" 1.6s settle:
    hips: flex 80
    knees: flex 95
    pelvis: hinge 25
    shoulders: flex 70
    ground-lock: feet

  step "Drive up" 1.2s drive:
    hips: flex 0
    knees: flex 0
    pelvis: hinge 0
    shoulders: flex 0
    ground-lock: feet

  repeat 8
```
````

If a block has a mistake, the note shows the line and the reason.

- Start from the [movement library](https://www.posecode.org/moves/).
- Ask an LLM to write a movement with the [short prompt](https://www.posecode.org/prompt.txt).
- Read the [language specification](https://www.posecode.org/spec.html).

## Network use

The plugin downloads the 3D figure from `https://www.posecode.org/models/` when a player is shown. Your notes are not sent. Without a connection, the player uses a simple built-in figure. The **Edit** link opens the movement in the Posecode playground and puts its text in the link after `#`, which browsers do not send to the server.

## Install by hand

Copy `main.js`, `manifest.json`, and `styles.css` from the latest release into `<vault>/.obsidian/plugins/posecode/`, then turn the plugin on under **Settings → Community plugins**.

## Build

```bash
npm install
npm run build
```

## License

AGPL-3.0-only. This is an animation tool, not medical or coaching advice.
