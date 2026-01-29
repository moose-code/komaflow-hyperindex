# Komaflow HyperIndex Indexer

An [Envio HyperIndex](https://docs.envio.dev) indexer for the Koma protocol (KOMA token) on Arbitrum Sepolia.

## Indexed Events

- `Minted` - Token minting events
- `Burned` - Token burning events
- `Transfer` - Token transfers
- `Blacklisted` - Account blacklisting
- `UnBlacklisted` - Account un-blacklisting
- `BlacklisterChanged` - Blacklister role changes
- `Upgraded` - Proxy implementation upgrades

## Getting Started

1. Get a HyperSync API key from https://envio.dev/app/api-tokens
2. Add it to `.env` as `ENVIO_API_TOKEN`
3. Run the indexer:

```bash
pnpm i
pnpm dev
```

Visit http://localhost:8080 for the GraphQL Playground (password: `testing`).

## Development

Generate types after schema/config changes:

```bash
pnpm codegen
```

## Note

This is boilerplate that indexes all events and saves raw event data. Handler logic can be added to compute derived state (e.g., balances, aggregations).

## Pre-requisites

- [Node.js v22+](https://nodejs.org/en/download/current)
- [pnpm v8+](https://pnpm.io/installation)
- [Docker](https://www.docker.com/products/docker-desktop/) or [Podman](https://podman.io/)
