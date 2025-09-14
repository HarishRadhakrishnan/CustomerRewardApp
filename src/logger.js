import pino from "pino";

function send(level, logEvent) {
  // You can customize this to send logs to a server or external service
  console.log(`[${level.toUpperCase()}]`, logEvent);
}

const logger = pino({
  browser: {
    serialize: true,
    asObject: true,
    transmit: {
      send,
    },
  },
});

export default logger;
