import {
  Koma,
  type Minted,
  type Burned,
  type Transfer,
  type Blacklisted,
  type UnBlacklisted,
  type BlacklisterChanged,
  type Upgraded,
} from "generated";

Koma.Minted.handler(async ({ event, context }) => {
  const entity: Minted = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    to: event.params.to,
    amount: event.params.amount,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    log_index: BigInt(event.logIndex),
  };
  context.Minted.set(entity);
});

Koma.Burned.handler(async ({ event, context }) => {
  const entity: Burned = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    from: event.params.from,
    amount: event.params.amount,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    log_index: BigInt(event.logIndex),
  };
  context.Burned.set(entity);
});

Koma.Transfer.handler(async ({ event, context }) => {
  const entity: Transfer = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    from: event.params.from,
    to: event.params.to,
    amount: event.params.value,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    log_index: BigInt(event.logIndex),
  };
  context.Transfer.set(entity);
});

Koma.Blacklisted.handler(async ({ event, context }) => {
  const entity: Blacklisted = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    account: event.params.account,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    log_index: BigInt(event.logIndex),
  };
  context.Blacklisted.set(entity);
});

Koma.UnBlacklisted.handler(async ({ event, context }) => {
  const entity: UnBlacklisted = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    account: event.params.account,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    log_index: BigInt(event.logIndex),
  };
  context.UnBlacklisted.set(entity);
});

Koma.BlacklisterChanged.handler(async ({ event, context }) => {
  const entity: BlacklisterChanged = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    newBlacklister: event.params.newBlacklister,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    log_index: BigInt(event.logIndex),
  };
  context.BlacklisterChanged.set(entity);
});

Koma.Upgraded.handler(async ({ event, context }) => {
  const entity: Upgraded = {
    id: `${event.chainId}-${event.block.number}-${event.logIndex}`,
    implementation: event.params.implementation,
    block_number: BigInt(event.block.number),
    timestamp: BigInt(event.block.timestamp),
    log_index: BigInt(event.logIndex),
  };
  context.Upgraded.set(entity);
});
