# Aurebesh Translator

Turns English into Aurebesh, the alphabet from Star Wars, in the same theme as [my website](https://xcharlottex.info).

**Try it:** https://xcharlottex.info/Aurebesh-Translator/

<img src="images/preview.png" alt="The translator turning English into Aurebesh">

## What it does

- **Translate:** type in English and the Aurebesh appears as you go
- **Joined letters:** one symbol for pairs like th, sh and ng, or switch it off
- **Save as picture:** makes an image you can post anywhere
- **Read:** tap the symbols you can see and read them in English
- **Alphabet:** every letter, joined letter and number with its name
- **Web app:** install it on your phone or computer, and it works offline too

Nothing you type leaves your device.

## Languages

| Language | What it does here |
|---|---|
| HTML | The page |
| CSS | The theme |
| TypeScript | The translator (`ts/aurebesh.ts`, compiled to `js/aurebesh.js`) |
| JavaScript | The buttons, pages and pictures (`js/main.js`), the star background (`js/sky.js`) and offline use (`sw.js`) |
| Ruby | The command line version, a small API, tests and the letter list |

## Ruby version

You need Ruby 3 or newer, nothing else to install.

```
ruby ruby/translate.rb "Hello there"
ruby ruby/translate.rb --separate "Hello there"
ruby ruby/translate.rb --english "Herf Esk Leth Leth Osk"
```

To run the API on your own computer:

```
ruby ruby/api.rb
```

| Address | What you get |
|---|---|
| `http://localhost:4567/translate?text=hello` | The letters and their names |
| `http://localhost:4567/translate?text=the&joined=false` | The same without joined letters |
| `http://localhost:4567/english?names=Herf+Isk` | English from letter names |
| `http://localhost:4567/letters` | The whole alphabet |

## Changing it

- Letters: edit `data/letters.json`, then run `ruby ruby/build.rb`
- Translator: edit `ts/aurebesh.ts`, then run `tsc -p ts`
- Tests: `ruby ruby/test.rb`
- After changing a css or js file, change its `?v=` number in `index.html`

## Credits

- Font: [Aurebesh AF](https://aurekfonts.github.io) by AurekFonts, public domain (CC0)
- Idea from this [Aurebesh Translator](https://web.cs.dal.ca/~peachey/aurebesh/)

This is fan-made and not connected to Lucasfilm or Disney. Star Wars belongs to them.

See [LICENSE](LICENSE) for what you can do with the code.
