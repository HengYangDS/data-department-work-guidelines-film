## 1. Refresh the supply

- [x] 1.1 Run `uv lock --upgrade` in the lane and confirm `uv.lock` moves only annotated-types 0.8.0 → 0.9.0 and pyyaml 6.0.4 → 6.0.5.
- [x] 1.2 Set Vale to 3.33.2 in `.config/mise/config.toml` and run `mise lock`; done when `mise.lock` records 3.33.2 and no other tool moves.
- [x] 1.3 Confirmed `package-lock.json` already holds the declared npm versions (@puppeteer/browsers 3.3.3, puppeteer-core 26.3.0, prettier 3.10.3); `npm outdated` is empty in the lane.
- [ ] 1.4 Run the repository's check command and proof as its governance declares; done when the checks pass on the lane head.
