import { CustomEditor, type ExtensionAPI, type ExtensionContext, type KeybindingsManager } from "@earendil-works/pi-coding-agent";
import { truncateToWidth, type EditorTheme, type TUI } from "@earendil-works/pi-tui";

// Keep Pi's editor layout, cursor markers, completion, and application keybindings.
// Reuse the editor's spacer rows as symmetric tinted padding.
// This private tag is removed before any rendered line reaches the terminal.
const bottomEdgeTag = "\u0000soft-prompt-bottom\u0000";

class SoftPromptEditor extends CustomEditor {
  constructor(tui: TUI, theme: EditorTheme, keys: KeybindingsManager, private readonly ui: ExtensionContext["ui"]) {
    super(tui, theme, keys, { paddingX: 2 });
  }

  override setPaddingX(padding: number): void {
    super.setPaddingX(Math.max(2, padding));
  }

  protected override renderTopBorder(width: number, hidden: number): string {
    return this.edge(width, hidden, "↑");
  }

  protected override renderBottomBorder(width: number, hidden: number): string {
    return bottomEdgeTag + this.edge(width, hidden, "↓");
  }

  private edge(width: number, hidden: number, arrow: string): string {
    return hidden > 0
      ? this.ui.theme.fg("muted", truncateToWidth(`  ${arrow} ${hidden} more`, width, "", true))
      : " ".repeat(width);
  }

  override render(width: number): string[] {
    if (width < 1) return [];
    const lines = super.render(width);
    const bottom = lines.findIndex((line, index) => index > 0 && line.startsWith(bottomEdgeTag));
    if (bottom < 0) return lines;
    return lines.map((line, index) => {
      if (index > bottom) return line;
      const content = index === bottom ? line.slice(bottomEdgeTag.length) : line;
      return this.ui.theme.style(content, { bg: this.ui.theme.colors.scrollbarTrack });
    });
  }
}

export default function softPrompt(pi: ExtensionAPI) {
  pi.on("session_start", (_event, ctx) => {
    if (!ctx.hasUI || !ctx.ui.getEditorComponent || !ctx.ui.setEditorComponent) return;
    if (ctx.ui.getEditorComponent()) {
      ctx.ui.notify("Soft Prompt skipped: another extension already provides the editor.", "warning");
      return;
    }
    ctx.ui.setEditorComponent((tui, theme, keys) => new SoftPromptEditor(tui, theme, keys, ctx.ui));
  });
}
