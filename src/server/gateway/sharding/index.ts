import { parseIntStrict } from "@alextheman/utility";

import app from "src/server/gateway/sharding/app";

const PORT = parseIntStrict(process.env.SHARD_PORT ?? "5050");

app.listen(PORT, (error) => {
  if (error) {
    console.error(error);
  } else if (process.env.SHARD_BASE_URL) {
    console.info(`Listening for requests at ${process.env.SHARD_BASE_URL}`);
  } else {
    console.info(`Listening for requests on port ${PORT}`);
  }
});
