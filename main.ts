import { Plugin } from "obsidian";
import { validatePosecode } from "posecode-embed";

/** Show why a block did not render, with its source, so it can be fixed in place. */
function renderErrors(source: string, el: HTMLElement): void {
  const { errors } = validatePosecode(source);
  const list = el.createEl("ul", { cls: "posecode-errors" });
  for (const { line, message } of errors) {
    list.createEl("li", { text: `Line ${line}: ${message}` });
  }
  el.createEl("pre").createEl("code", { text: source });
}

export default class PosecodePlugin extends Plugin {
  onload(): void {
    this.registerMarkdownCodeBlockProcessor("posecode", (source, el) => {
      const text = source.trim();
      const { ir, errors } = validatePosecode(text);
      if (!ir || errors.length > 0) return renderErrors(text, el);
      // Importing posecode-embed registers <posecode-player>. It reads its text
      // when it is attached, and frees its WebGL context when it is removed.
      const player = document.createElement("posecode-player");
      player.textContent = text;
      el.appendChild(player);
    });
  }
}
