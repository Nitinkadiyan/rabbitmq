const amqp = require("amqplib");

const receiveMessages = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "new_product_launch";
    const exchangeType = "fanout";

    await channel.assertExchange(exchange, exchangeType, { durable: true });

  
    const queue = await channel.assertQueue("", { exclusive: true });
      console.log("Waiting for message",queue);
      await channel.bindQueue(queue.queue,exchange,"");

    channel.consume(
      queue.queue,
      (msg) => {
        if (msg != null) {
          console.log("product : ", product.name);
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
