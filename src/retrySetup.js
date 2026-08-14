const amqp = require("amqplib");

const retryExchange = async () => {
  try {
    console.log("mikku");
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const mailExchange = "mail_exchange";
    const retryExchange = "mail_retry_exchange";
    console.log("nikku");
    // await channel.assertExchange(retryExchange, "direct", { durable: true });
    await channel.assertExchange(retryExchange, "direct", { durable: true });
    const retryQueue = "mail_retry_queue";
    await channel.assertQueue(retryQueue, {
      durable: true,
      arguments: {
        "x-message-ttl": 6000,
        "x-dead-letter-exchange": mailExchange,
        "x-dead-letter-routing-key": "mail",
      },
    });
    await channel.bindQueue(retryQueue, retryExchange, "retry");
    console.log("retry exchange created");
    console.log("retry queue created");
    console.log("retry infrastructure is ready");
    await connection.close();
  } catch (error) {
    console.log(error);
  }
};
retryExchange();