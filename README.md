# Ripple

[简体中文](README_ZH.md)

Ripple is an Obsidian theme for light and dark mode. It adds offline gradients to note panes, ripple glass to rendered code blocks, colorful blockquotes, and distinct styles for heading levels. The file explorer marks folders with moons and files with stars.

## Installation

### Community themes

In Obsidian, go to **Settings → Appearance → Themes → Manage**, search for **Ripple**, and click **Use**.

### Manual installation

1. Download [manifest.json](manifest.json) and [theme.css](theme.css) from the repository root.
2. Place both files in `.obsidian/themes/Ripple/` inside your vault.
3. Go to **Settings → Appearance** and choose **Ripple** from the **Themes** dropdown. If Ripple has yet to appear in the list, reopen Obsidian.

Ripple follows Obsidian's base color scheme. You can set the accent color under **Appearance**. If you previously used the Notes CSS snippets, disable the matching snippets to avoid duplicate rules and settings.

## Ripple glass customization

Ripple applies the default ripple glass effect to rendered code blocks and pop-up menus. The following plugins let you adjust both with the same settings.

1. In **Settings → Community plugins → Browse**, find, install, and enable **Style Settings**. It provides visual controls for blur, tint, and inner and outer shadows.
2. To adjust **noise frequency** and **distortion strength** in real time, download both **Code Glass Controls** files and place them in `.obsidian/plugins/code-glass-controls/` inside your vault. [manifest.json](plugins/code-glass-controls/manifest.json) · [main.js](plugins/code-glass-controls/main.js)
3. In **Settings → Community plugins**, refresh the installed plugins list and enable **Code Glass Controls**.
4. Open **Settings → Style Settings → 水纹玻璃** (Ripple glass) and turn on **启用高级参数** (Enable advanced settings). Code Glass Controls applies the two slider values to the shared SVG filter.

Code blocks being edited in Live Preview use Obsidian's editor layout.

## Custom styles in notes

Paste the HTML below into a note. Highlights and keycaps can appear inline. Place a file label on its own line with a blank line before the following code block. Use plain text inside the tags and put inline code and wikilinks outside them.

| Template file  | Purpose                       | HTML to copy                                     |
| -------------- | ----------------------------- | ------------------------------------------------ |
| `General.md` | General highlight             | `<mark class="general">Placeholder</mark>`     |
| `Tip.md`     | Practical tip                 | `<mark class="tip">Placeholder</mark>`         |
| `Warn.md`    | Caution                       | `<mark class="warn">Placeholder</mark>`        |
| `Stress.md`  | Strong emphasis               | `<mark class="stress">Placeholder</mark>`      |
| `Gray.md`    | Gray highlight                | `<mark class="gray">Placeholder</mark>`        |
| `Dark.md`    | Dark highlight                | `<mark class="dark">Placeholder</mark>`        |
| `Key.md`     | Keycap or keyboard shortcut   | `<button class="__key">Placeholder</button>`   |
| `File.md`    | Filename above a code example | `<div class="__single_file">Placeholder</div>` |

````markdown
<mark class="tip">Check the input first</mark>, then call `validate`.

Press <button class="__key">Ctrl</button> + <button class="__key">P</button> to open the command palette.

<div class="__single_file">index.js</div>

```js
validate(input);
```
````

### Insert styles with Templates

1. In your vault's template folder (for example, `_templates/`), create a Markdown file for each style you use often. Paste the corresponding line of HTML from the table into each file.
2. Enable **Templates** in **Settings → Core plugins** and select the folder in **Settings → Templates**.
3. Place the cursor where you want the style, run **Insert template** from the command palette, and replace “Placeholder” with your text. You can also assign a shortcut to **Insert template** under **Settings → Hotkeys**.

You can reuse existing `General.md`, `Tip.md`, and other matching templates. [Obsidian Templates documentation](https://help.obsidian.md/plugins/templates)

## Local development

Use Node.js 22.12+ and npm in the theme directory. Edit the relevant module under `src/`. Run `npm ci` once to install the build tools. The build generates a minified `theme.css` for installation and a readable [theme.source.css](theme.source.css) with the modules in cascade order. Both files preserve the Style Settings configuration blocks.

Modules are organized by the part of Obsidian they style. Filenames use lowercase English and hyphens. The structure follows [Minimal&#39;s source entry point](https://github.com/kepano/obsidian-minimal/blob/master/src/scss/index.scss).

| Directory             | Scope                                        | Examples                                                            |
| --------------------- | -------------------------------------------- | ------------------------------------------------------------------- |
| `src/variables/`    | Global variables and light and dark palettes | `root.css`, `theme.css`                                         |
| `src/app/`          | Workspace and pane backgrounds               | `workspace.css`                                                   |
| `src/components/`   | Interface components                         | `modals.css`, `popovers.css`                                    |
| `src/content/`      | Note content                                 | `headings.css`, `code.css`, `blockquotes.css`, `tables.css` |
| `src/features/`     | Custom markup and cross-component features   | `keyboard-keys.css`, `reduced-motion.css`                       |
| `src/plugins-core/` | Obsidian core plugins                        | `file-explorer.css`, `graph.css`                                |
| `src/plugins/`      | Community plugin and editor integrations     | `style-settings.css`, `monaco-editor.css`                       |

Add new modules to [src/modules.json](src/modules.json) in cascade order. The watcher rebuilds when you save a CSS module or edit the module list.

| Command                      | Purpose                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------ |
| `npm run build`            | Combine the CSS and write both outputs                        |
| `npm run watch`            | Build once and rebuild when a module changes                                   |
| `npm ci`, `npm run lint` | Install locked dependencies and lint the modules and readable bundle |

Select Ripple in your test vault and run `npm run watch` to preview changes as Obsidian reloads the theme. Rebuild before a release and include both generated stylesheets alongside the modules.

## Release checklist

The manifest declares Obsidian 1.10.6 as the minimum version. Before a release, check light and dark mode, Reading view, Live Preview, narrow panes, and optional plugins on the minimum supported version and target platforms. Confirm the licenses for embedded assets and retain the repository's [LICENSE](LICENSE).

Prepare a 16:9 screenshot of the theme in use (512 × 288 recommended). Check that `versions.json`, `manifest.json`, and the version tag agree. The release workflow generates a draft GitHub Release with `manifest.json` and `theme.css`. After publishing the release, follow the Obsidian community theme submission process. [Theme guidelines](https://docs.obsidian.md/Themes/App+themes/Theme+guidelines) · [Theme submission guide](https://docs.obsidian.md/themes/app-themes/submit-theme)
