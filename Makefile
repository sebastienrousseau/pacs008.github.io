# SPDX-License-Identifier: Apache-2.0 OR MIT
.PHONY: all build check serve theme-sync clean help

all: build

help:
	@echo "make build  - build the site into public/ and run ssg audit"
	@echo "make check  - build, then run the tests and the locale and compliance audits CI runs"
	@echo "make serve  - build, then serve public/ on http://127.0.0.1:8000"
	@echo "make theme-sync THEME_DIR=<ssg-themes>/themes/settlement - copy _layouts/ from the theme"
	@echo "make clean  - remove build output"

# build.sh runs ssg, the post-build fixes and the link, coverage and
# artefact checks; `ssg audit` then checks the final files (WCAG,
# JSON-LD, CSP/SRI, links, metadata, feeds...).
build:
	./build.sh
	ssg audit -o public -f config.toml --skip-network

# The single gate: everything the quality-gate workflow runs.
check: build
	npm test
	node scripts/validate-all-locales.mjs
	node scripts/audit-full-compliance.mjs

serve: build
	python3 -m http.server 8000 --bind 127.0.0.1 --directory public

# The layouts come from the Settlement theme (themes/settlement) in ssg-themes.github.io; CI
# fails when _layouts/ differs from the theme at its pinned commit.
theme-sync:
	@test -d "$(THEME_DIR)/_layouts" || { echo "theme not found at $(THEME_DIR) (set THEME_DIR to <ssg-themes>/themes/settlement)"; exit 1; }
	rm -rf _layouts
	cp -R "$(THEME_DIR)/_layouts" _layouts
	@git --no-pager diff --stat -- _layouts

clean:
	rm -rf public docs_build .wrangler
