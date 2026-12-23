export type Token = { text: string; kind: 'key' | 'text' | 'word' | 'call' | 'plain' };

/** Enough colouring for the short YAML file in the hero. Not a full parser. */
export function highlight(line: string): Token[] {
  const m = /^(\s*(?:- )?)([\w-]+)(:)(\s*)(.*)$/.exec(line);
  if (!m) return [{ text: line, kind: 'plain' }];
  const [, lead, key, colon, gap, value] = m;
  const kind: Token['kind'] = /\(.*\)$/.test(value) ? 'call' : /^(true|false|push|test|build|deploy)$/.test(value) ? 'word' : 'text';
  return [{ text: lead, kind: 'plain' }, { text: key, kind: 'key' }, { text: colon + gap, kind: 'plain' }, ...(value ? [{ text: value, kind }] : [])];
}
