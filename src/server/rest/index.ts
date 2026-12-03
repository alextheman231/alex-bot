import { parseIntStrict } from "@alextheman/utility";

import app from "src/server/rest/app";

const PORT = parseIntStrict(process.env.REST_PORT ?? "8080");

app.listen(PORT, (error) => {
  if (error) {
    console.error(error);
  } else if (process.env.REST_BASE_URL) {
    console.info(`Listening for requests at ${process.env.REST_BASE_URL}`);
  } else {
    console.info(`Listening for requests on port ${PORT}`);
  }
});
