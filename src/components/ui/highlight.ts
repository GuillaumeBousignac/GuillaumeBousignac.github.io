import type { CodeLanguage } from '../../data/types';

/** Catégories de jetons, chacune associée à une couleur (variables --code-* de tokens.css). */
export type TokenKind = 'comment' | 'string' | 'number' | 'keyword' | 'type' | 'fn' | 'key' | 'section' | 'punct';

export interface Token {
  kind: TokenKind | null;
  text: string;
}

type Rule = [TokenKind, RegExp];

const JAVA_KEYWORDS =
  'abstract|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|enum|extends|false|final|finally|float|for|if|implements|import|instanceof|int|interface|long|new|null|package|private|protected|public|return|short|static|super|switch|this|throw|throws|true|try|var|void|while';

/**
 * Règles par langage, essayées dans l'ordre à chaque position.
 * Volontairement simple : de quoi colorer des extraits courts, pas un analyseur complet.
 */
const RULES: Record<CodeLanguage, Rule[]> = {
  java: [
    ['comment', /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
    ['string', /"(?:[^"\\\n]|\\.)*"/y],
    ['number', /\b\d[\d_]*(?:\.\d+)?[fFdDlL]?\b/y],
    ['keyword', new RegExp(`\\b(?:${JAVA_KEYWORDS})\\b`, 'y')],
    ['type', /\b[A-Z][A-Za-z0-9_]*\b/y],
    ['fn', /\b[a-z_][A-Za-z0-9_]*(?=\()/y],
    ['punct', /[{}()[\];,.]/y],
  ],
  json: [
    ['key', /"(?:[^"\\\n]|\\.)*"(?=\s*:)/y],
    ['string', /"(?:[^"\\\n]|\\.)*"/y],
    ['number', /-?\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b/y],
    ['keyword', /\b(?:true|false|null)\b/y],
    ['punct', /[{}[\],:]/y],
  ],
  toml: [
    ['comment', /#[^\n]*/y],
    ['section', /^[ \t]*\[[^\]\n]+\]/my],
    ['key', /^[ \t]*[A-Za-z0-9_.-]+(?=[ \t]*=)/my],
    ['string', /"(?:[^"\\\n]|\\.)*"/y],
    ['number', /\b\d[\d_]*(?:\.\d+)?\b/y],
    ['keyword', /\b(?:true|false)\b/y],
    ['punct', /[=[\],]/y],
  ],
  yaml: [
    ['comment', /#[^\n]*/y],
    ['key', /^[ \t]*[A-Za-z0-9_-]+(?=:)/my],
    ['string', /"(?:[^"\\\n]|\\.)*"/y],
    ['number', /(?<![\w.-])\d+(?:\.\d+)*\b/y],
    ['punct', /[:[\],]/y],
  ],
};

export function highlight(code: string, language: CodeLanguage): Token[] {
  const rules = RULES[language];
  const tokens: Token[] = [];
  let plain = '';
  let i = 0;

  const flush = () => {
    if (plain) tokens.push({ kind: null, text: plain });
    plain = '';
  };

  while (i < code.length) {
    let matched = false;
    for (const [kind, re] of rules) {
      re.lastIndex = i;
      const m = re.exec(code);
      if (m && m[0].length > 0) {
        flush();
        tokens.push({ kind, text: m[0] });
        i += m[0].length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      // Avance d'un mot entier (ou d'un caractère) pour ne pas colorer le milieu d'un identifiant.
      const word = /[A-Za-z0-9_]+|[\s\S]/y;
      word.lastIndex = i;
      const m = word.exec(code);
      const text = m ? m[0] : code.charAt(i);
      plain += text;
      i += text.length;
    }
  }
  flush();
  return tokens;
}
