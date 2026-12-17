"use strict";
/* turns English into Aurebesh letters and their names */
(function () {
    const data = window.AUREBESH_LETTERS;
    /* letters the accent remover can't split */
    const special = {
        "ß": "ss", "æ": "ae", "œ": "oe", "ø": "o", "ł": "l", "đ": "d", "ð": "d", "þ": "th",
        "‘": "'", "’": "'", "“": "\"", "”": "\"", "–": "-", "\u2014": "-", "…": "..."
    };
    /* lowercase, no accents, plain quotes and dashes */
    function clean(text) {
        return text
            .toLowerCase()
            .replace(/./gu, (c) => special[c] ?? c)
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
    }
    function split(text, joined) {
        const chars = Array.from(clean(text));
        const tokens = [];
        for (let i = 0; i < chars.length; i++) {
            const pair = chars[i] + (chars[i + 1] ?? "");
            if (joined && data.joined[pair]) {
                tokens.push({ text: pair, name: data.joined[pair] });
                i++;
            }
            else {
                tokens.push({ text: chars[i], name: data.letters[chars[i]] ?? "" });
            }
        }
        return tokens;
    }
    /* "hi you" becomes "Herf Isk / Yirt Osk Usk" */
    function names(tokens) {
        return tokens
            .map((t) => t.name || (/\s/.test(t.text) ? "/" : t.text))
            .join(" ")
            .replace(/\/( \/)+/g, "/")
            .replace(/^\/ ?| ?\/$/g, "");
    }
    window.Aurebesh = { clean, split, names };
})();
