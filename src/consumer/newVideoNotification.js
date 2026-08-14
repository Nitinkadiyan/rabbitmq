const amqp = require("amqplib");

const receiveNotification = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "header_exchange";
    const exchangeType = "headers";

    await channel.assertExchange(exchange, exchangeType, {
      durable: true,
    });

    const queue = await channel.assertQueue("", {
      durable: true,
    });

    await channel.bindQueue(queue.queue, exchange, "", {
      "x-match": "all",
      "notification-type": "new_video",
      "content-type": "video",
    });

    console.log("Waiting for new video notifications...");

    channel.consume(queue.queue, (message) => {
      if (message !== null) {
        console.log("Received:", message.content.toString());

        console.log("Headers:", message.properties.headers);

        channel.ack(message);
      }
    });
  } catch (error) {
    console.log(error);
  }
};

receiveNotification();
