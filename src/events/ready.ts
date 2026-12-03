import type { Ready } from "src/clients/bot/types";

// oxlint-disable-next-line func-style -- We need to declare it this way to make use of the type annotation.
const ready: Ready = async ({ shardId, user }) => {
  console.info(`Shard ${shardId} ready, user ID: ${user.id}`);
};

export default ready;
