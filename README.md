# Red Ball 4 (unpacked)

- `index.html`: the page and loading screen
- `js/main.js`: starts the game
- `js/sdk.js`: local stand-in for the ad SDK
- `unity/loader.js`, `unity/framework.js`: Unity's scripts, formatted to be readable
- `unity/game.wasm`, `unity/game.data`: compiled game logic and assets

It needs a web server; opening `index.html` as a file does not work. To run it locally:
`python3 -m http.server`, then open http://localhost:8000
