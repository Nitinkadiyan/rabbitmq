const connectRabbitMQ = require("./config/rabbitmq");

const start = async () => {
  const rabbitmq = await connectRabbitMQ();

  if (!rabbitmq) {
    console.log("Could not connect to RabbitMQ");
    return;
  }

  console.log("Connection and channel are ready");
};

start();