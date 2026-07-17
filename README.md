# uuid-batch-cli

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)](#)
[![Portfolio](https://img.shields.io/badge/portfolio-meetdave.space-purple)](https://meetdave.space)
[![GitHub](https://img.shields.io/badge/GitHub-meetdavehq-181717?logo=github)](https://github.com/meetdavehq)
[![Build100](https://img.shields.io/badge/Build100-%2322-blue)](#)

> Generate one or many **UUID v4** values from the CLI (`crypto.randomUUID`). Zero dependencies.

---

## Overview

```bash
node bin/uuid.js
node bin/uuid.js --count=10
node bin/uuid.js --count=5 --json
```

## Problem statement

Scripts and seeders need bulk UUIDs without pasting from random websites.

## Features

- RFC 4122 UUID v4  
- Batch generation (1–100000)  
- `--json` output  

## Installation

```bash
git clone https://github.com/meetdavehq/uuid-batch-cli.git
cd uuid-batch-cli
node bin/uuid.js --count=3
```

## Usage

```bash
node bin/uuid.js --count=20
```

## API Reference

`uuidv4()` · `uuidBatch(count)`

## Author

Built by **Dave** ([@meetdavehq](https://github.com/meetdavehq)) as part of the Build100 challenge.

- Portfolio: [meetdave.space](https://meetdave.space)
- GitHub: [github.com/meetdavehq](https://github.com/meetdavehq)
- Email: olumefundavid@gmail.com

## License

MIT — [LICENSE](LICENSE)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md)

---

**Build100 project #22** · Beginner · Node CLI · v1.0.0

Portfolio: [meetdave.space](https://meetdave.space) · GitHub: [@meetdavehq](https://github.com/meetdavehq)
