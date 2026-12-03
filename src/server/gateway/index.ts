import { parseIntStrict } from "@alextheman/utility";

import app from "src/server/gateway/app";

const PORT = parseIntStrict(process.env.GATEWAY_MANAGER_PORT ?? "9090");

app.listen(PORT, (error) => {
  if (error) {
    console.error(error);
  } else if (process.env.GATEWAY_MANAGER_BASE_URL) {
    console.info(`Listening for requests at ${process.env.GATEWAY_MANAGER_BASE_URL}`);
  } else {
    console.info(`Listening for requests on port ${PORT}`);
  }
});
