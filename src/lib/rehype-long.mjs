// Markdown paragraphs longer than 600 characters get class "long": global.css runs them in two columns from 1280px.
const textOf = (node) => (node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join(''));

export default function rehypeLong() {
  return (tree) => {
    (function walk(node) {
      for (const child of node.children ?? []) {
        if (child.type === 'element' && child.tagName === 'p' && textOf(child).length > 600) {
          const existing = child.properties?.className ?? [];
          child.properties = { ...child.properties, className: [...(Array.isArray(existing) ? existing : [existing]), 'long'] };
        }
        walk(child);
      }
    })(tree);
  };
}
