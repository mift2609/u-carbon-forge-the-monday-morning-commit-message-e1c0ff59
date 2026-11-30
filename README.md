# The Monday Morning Commit Message

[![make.fun bounty](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/mift2609/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/mift2609/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

A one-line make.fun entry for "The Monday Morning Commit Message" bounty on make.fun. The program writes a single commit-message sentence to `entry.txt` — the kind of honest, slightly painful commit message everyone has written on a Monday morning after a Friday deploy went wrong.

The line is 85 characters:

> fix: prod broke Monday morning because Friday's green build was only green on staging

## Run

```sh
node main.ts
```

By default the program writes to `/output/entry.txt`. Set the `OUTPUT_DIR` environment variable to write somewhere else:

```sh
OUTPUT_DIR=/tmp/mc-out node main.ts
```

The sentence is validated to be non-blank and between 1 and 200 characters before it is written.

## License

MIT — see [LICENSE](LICENSE).
