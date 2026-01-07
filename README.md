# Consumer Linked (Mode B)

This repo demonstrates **Mode B** consumption of shared-utils:
- Uses shared-utils as a git submodule
- Packages integrated into pnpm workspace
- Requires special install script for linking

## Setup

```bash
# Clone with submodules
git clone --recursive <repo-url>

# Or if already cloned:
git submodule update --init

# Run linked install
bun scripts/install.ts

# Run
bun dev
```

## How it works

1. `shared-utils` is added as git submodule in `submodules/`
2. `pnpm-workspace.yaml` includes `submodules/shared-utils/packages/**`
3. Install script handles the "linking dance":
   - Remove submodule node_modules
   - Install in root (resolves all deps)
   - Symlink submodule node_modules → root
   - Update submodule lockfile
4. Changes to shared-utils reflect immediately (no publish needed)

## When to use Mode B

- Active co-development of shared-utils and this repo
- Need immediate feedback on shared-utils changes
- Contributing back to shared-utils
