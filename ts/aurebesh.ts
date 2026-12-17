/* turns English into Aurebesh letters and their names */

interface LetterData {
  letters: Record<string, string>;
  joined: Record<string, string>;
}

/* one Aurebesh symbol, name is empty for spaces, numbers and punctuation */
interface Token {
  text: string;
  name: string;
}

interface Window {
  AUREBESH_LETTERS: LetterData;
  Aurebesh: {
    clean(text: string): string;
    split(text: string, joined: boolean): Token[];
    names(tokens: Token[]): string;
  };
}

(function (): void {
  const data = window.AUREBESH_LETTERS;

  /* letters the accent remover can't split */
  const special: Record<string, string> = {
    "ß": "ss", "æ": "ae", "œ": "oe", "ø": "o", "ł": "l", "đ": "d", "ð": "d", "þ": "th",
    "‘": "'", "’": "'", "“": "\"", "”": "\"", "–": "-", "\u2014": "-", "…": "..."
  };

  /* lowercase, no accents, plain quotes and dashes */
  function clean(text: string): string {
    return text
      .toLowerCase()
      .replace(/./gu, (c) => special[c] ?? c)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function split(text: string, joined: boolean): Token[] {
    const chars = Array.from(clean(text));
    const tokens: Token[] = [];
    for (let i = 0; i < chars.length; i++) {
      const pair = chars[i] + (chars[i + 1] ?? "");
      if (joined && data.joined[pair]) {
        tokens.push({ text: pair, name: data.joined[pair] });
        i++;
      } else {
        tokens.push({ text: chars[i], name: data.letters[chars[i]] ?? "" });
      }
    }
    return tokens;
  }

  /* "hi you" becomes "Herf Isk / Yirt Osk Usk" */
  function names(tokens: Token[]): string {
    return tokens
      .map((t) => t.name || (/\s/.test(t.text) ? "/" : t.text))
      .join(" ")
      .replace(/\/( \/)+/g, "/")
      .replace(/^\/ ?| ?\/$/g, "");
  }

  window.Aurebesh = { clean, split, names };
})();
