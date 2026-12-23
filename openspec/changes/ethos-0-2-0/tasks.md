# Tasks

## 1. The pin

- [ ] 1.1 Move `"github:HengYangDS/ethos"` in `.config/mise/config.toml` to `0.2.0`, run `mise lock "github:HengYangDS/ethos"` and check `.ethos/profile.toml`. Done when `mise.lock` holds the 0.2.0 entry with `provenance = "github-attestations"` and no other lock entry changed.
- [ ] 1.2 Install from the lock on this host, switch the hook runtime to 0.2.0 and run the full proof at the lane head. Done when `mise install --locked` passes, the hook runtime is the 0.2.0 installation, `ethos status` reports no gap and the full proof passes every gate.
- [ ] 1.3 Land on dev, push, retire the lane and tick 1.1 and 1.2 with their results. Done when dev and origin/dev carry the change and the lane is retired.
