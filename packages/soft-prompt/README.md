# Pi Soft Prompt

A borderless, theme-aware prompt for [Pi](https://pi.dev/). The editor uses the active theme’s `scrollbarTrack` color for a continuous surface, with one padding row above and one below. The working indicator and autocomplete stay outside the tint. Pi’s editing and shortcuts are preserved.

## Install

After publication:

```sh
pi install npm:pi-soft-prompt
```

Restart Pi or run `/reload`. To try a single invocation without saving an install, run `pi -e npm:pi-soft-prompt`. From a checkout of Pi Open UI, use `pi -e ./packages/soft-prompt/extension.ts` instead.

Soft Prompt does not require any specific theme. It pairs well with [Ink & Copper](https://github.com/flaminigo/pi-themes). Tested on Pi 1.10.0. If another extension already owns the editor, Soft Prompt skips it; an extension loaded later can also take precedence. Don’t load the local prototype with `-e` alongside an installed copy.

Remove it with `pi remove npm:pi-soft-prompt`.

MIT licensed; see [LICENSE](LICENSE).
