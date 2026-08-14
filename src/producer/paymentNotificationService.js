const amqp = require("amqplib");

const receiveMessages = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "notification_exchange";
    const queue = "payment_queue";

    await channel.assertExchange(exchange, "topic", { durable: true });
    await channel.assertQueue(queue, { durable: true });
    await channel.bindQueue(queue,exchange,"payment.*");
    console.log("Waiting for message");
    channel.consume(
      queue,
      (msg) => {
        if (msg != null) {
          console.log("payment notification is executed");
          channel.ack(msg);
        }
      },
      { noAck: false },
    );
  } catch (error) {
    console.log(error);
  }
};
receiveMessages();