#!/usr/bin/env bun

/**
 * Linked install script - handles submodule workspace integration
 *
 * This is the "linking dance" required for Mode B:
 * 1. Remove node_modules from submodule
 * 2. Run pnpm install in root
 * 3. Symlink submodule node_modules to root
 * 4. Run pnpm install --lockfile-only in submodule
 */

import { $ } from 'bun'

const WORKSPACE_ROOT = process.cwd()

console.log('🔗 Running linked install...')

// Step 1: Remove submodule node_modules
console.log('1. Removing submodule node_modules...')
await $`rm -rf submodules/shared-utils/node_modules`

// Step 2: Run pnpm install in root
console.log('2. Running pnpm install in root...')
await $`pnpm install`

// Step 3: Symlink submodule node_modules to root
console.log('3. Symlinking submodule node_modules...')
await $`rm -rf ${WORKSPACE_ROOT}/submodules/shared-utils/node_modules`
await $`ln -sfv ${WORKSPACE_ROOT}/node_modules ${WORKSPACE_ROOT}/submodules/shared-utils`

// Step 4: Update submodule lockfile
console.log('4. Updating submodule lockfile...')
await $`cd submodules/shared-utils && pnpm install --lockfile-only`

console.log('✅ Linked install complete!')
