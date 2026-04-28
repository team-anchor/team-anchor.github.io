.PHONY: install build dev preview clean

install:
	pnpm install

build:
	pnpm install --frozen-lockfile
	pnpm build

dev:
	pnpm dev

preview:
	pnpm preview

clean:
	rm -rf dist .astro node_modules
