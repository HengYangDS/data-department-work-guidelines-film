# Tasks

## 1. The pin

- [ ] 1.1 Move `"github:HengYangDS/ethos"` in `.config/mise/config.toml` to `0.2.0-beta.18`, run `mise lock "github:HengYangDS/ethos"` and check `.ethos/profile.toml` for a `[screen]` gap. Done when `mise.lock` holds the beta.18 entry with `provenance = "github-attestations"`, no other lock entry changed, and the beta.18 scan reports no gap or the declaration is added.
- [ ] 1.2 Install from the lock on this host and run the full proof at the lane head with the pinned runtime. Done when `mise install --locked` passes, `ethos --version` reads 0.2.0-beta.18, `ethos status` reports no gap and the full proof passes every gate.
- [ ] 1.3 Land on dev, push, retire the lane and tick 1.1 and 1.2 with their results. Done when dev and origin/dev carry the change and the lane is retired.
