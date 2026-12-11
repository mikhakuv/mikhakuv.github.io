import rehypeRaw from 'rehype-raw';

// Markdown treats text following block HTML (such as <h4>) as raw HTML
// until a blank line. Recognize math there without editing the author's file.
export default function rehypeHtmlMath() {
  return (tree, file) => {
    const rawRanges = [];
    function collect(node) {
      if (node.type === 'raw' && node.position) {
        rawRanges.push([node.position.start.offset, node.position.end.offset]);
      }
      node.children?.forEach(collect);
    }
    collect(tree);
    const parsed = rehypeRaw()(tree, file);
    function transform(node) {
      if (['code', 'pre', 'script', 'style', 'textarea', 'math'].includes(node.tagName)) return;
      if (!node.children) return;
      node.children = node.children.flatMap((child) => {
        const offset = child.position?.start.offset;
        if (child.type !== 'text' || !rawRanges.some(([start, end]) => offset >= start && offset < end)) {
          transform(child);
          return [child];
        }
        const parts = [];
        let cursor = 0;
        const pattern = /(?<!\\)\$\$([\s\S]+?)(?<!\\)\$\$|(?<![\\$])\$(?!\$)([^\n$]+?)(?<!\\)\$(?!\$)/g;
        for (const match of child.value.matchAll(pattern)) {
          parts.push({ type: 'text', value: child.value.slice(cursor, match.index) });
          parts.push({
            type: 'element', tagName: 'code',
            properties: { className: ['language-math', match[1] !== undefined ? 'math-display' : 'math-inline'] },
            children: [{ type: 'text', value: match[1] ?? match[2] }],
          });
          cursor = match.index + match[0].length;
        }
        parts.push({ type: 'text', value: child.value.slice(cursor) });
        return parts;
      });
    }
    transform(parsed);
    return parsed;
  };
}
