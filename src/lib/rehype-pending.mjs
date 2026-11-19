// Markdown placeholders: wraps "[PENDIENTE: …]" and "[DATO A CONFIRMAR: …]" in <mark class="todo">, the same marked
// remark <Txt> gives the copy that does not come from Markdown. Registered in astro.config.mjs (markdown.rehypePlugins).
const PENDING = /(\[(?:PENDIENTE|DATO A CONFIRMAR)[^\]]*\])/;

export default function rehypePending() {
  return (tree) => {
    (function walk(node) {
      if (!node.children) return;
      node.children = node.children.flatMap((child) => {
        if (child.type === 'text' && PENDING.test(child.value)) {
          return child.value
            .split(PENDING)
            .filter(Boolean)
            .map((part) =>
              PENDING.test(part)
                ? { type: 'element', tagName: 'mark', properties: { className: ['todo'] }, children: [{ type: 'text', value: part }] }
                : { type: 'text', value: part },
            );
        }
        walk(child);
        return [child];
      });
    })(tree);
  };
}
