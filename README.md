# Frame Filler

A Figma plugin that creates a rectangle with all the visual properties of a selected frame — fills, strokes, effects, corner radius, opacity, and blend mode — then optionally breaks the frame into a group.

## Install

1. Download `frame-filler.zip` from the [latest release](../../releases/latest)
2. Unzip the folder
3. In Figma, go to **Plugins > Development > Import plugin from manifest...**
4. Select the `manifest.json` file from the unzipped folder

## Usage

1. Select a frame
2. Optionally type a suffix to append to the rectangle's name
3. Optionally check **Break original frame** (converts the frame to a group or ungroups it)
4. Click **Fill frame**

The plugin creates a rectangle at the bottom of the frame's layer stack with all its visual properties, then resets the frame's styling to defaults.

## Development

```bash
npm install
npm run build     # compile TypeScript
npm run watch     # compile on save
npm run lint      # check code
```

To test, load the plugin in Figma via **Plugins > Development > Import plugin from manifest...** and point to `manifest.json` in this directory.

## Creating a release

```bash
npm run release
```

This builds the project and creates `frame-filler.zip` containing the 3 files needed to run the plugin (`manifest.json`, `code.js`, `ui.html`).
