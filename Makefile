# The generators and checks live in ../linear-bits; they read this checkout.
LEARN ?= ../linear-bits
NVM := if [ -s "$${NVM_DIR:-$$HOME/.nvm}/nvm.sh" ]; then . "$${NVM_DIR:-$$HOME/.nvm}/nvm.sh" && nvm use "$$(cat $(LEARN)/.nvmrc)" >/dev/null; fi

export MEMORY_LANGUAGE_DIR := $(CURDIR)
export LINEARBITS_REQUIRE_MEMORY_LANGUAGE_SOURCE := 1

.DEFAULT_GOAL := help
.PHONY: help arch check grammar-check specs-check city-pin-check city-check web-arch web-test

help:
	@echo "make check | grammar-check | specs-check | city-pin-check | city-check | web-arch | web-test"

grammar-check:
	@$(NVM) && npm --prefix $(LEARN)/web run --silent check:memory-language

specs-check:
	@$(NVM) && npm --prefix $(LEARN)/web run --silent check-memory-room-specs

city-pin-check:
	@$(NVM) && npm --prefix $(LEARN) run --silent check:big-o-city-release

city-check:
	@$(NVM) && npm --prefix city run --silent check:content

# The UI under web/ builds and tests inside Learn, which mounts it as a sibling suite.
arch: web-arch

web-arch:
	@$(NVM) && node scripts/check-arch.mjs

web-test:
	@$(NVM) && npm --prefix $(LEARN)/web run --silent test:memory-language

check: grammar-check specs-check city-pin-check city-check web-arch
