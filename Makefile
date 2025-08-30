# Taxonomy Service Makefile
.PHONY: help setup dev test build deploy

help:
	@echo "Available commands:"
	@echo "  make setup    - Setup development environment"
	@echo "  make dev      - Start development server"
	@echo "  make test     - Run tests"
	@echo "  make build    - Build for production"
	@echo "  make deploy   - Deploy to staging"

setup:
	./scripts/setup-dev.sh

dev:
	cd backend && npm run start:dev

test:
	./scripts/test.sh

build:
	cd backend && npm run build
	cd frontend && npm run build

deploy:
	./scripts/deploy.sh staging
