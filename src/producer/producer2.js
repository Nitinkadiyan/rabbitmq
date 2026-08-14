const amqp = require("amqplib");

// async function sendMail() {
//   try {
//     console.log("hello");
//     const connection = await amqp.connect("amqp://localhost");
//     const channel = await connection.createChannel();
//     const exchange = "mail_exchange";

//     const message = {
//       to: "rahul@gmail.com",
//       from: "harish@gmail.com",
//       subject: "hellomail",
//       body: "helo rahaul how are you",
//     };
//     await channel.assertExchange(exchange, "direct", { durable: false });

//     await channel.assertQueue("subscribed_users_mail_queue", { durable: true });

//     await channel.bindQueue(
//       "subscribed_users_mail_queue",
//       exchange,
//       routingKeyForSubscribedUser,
//     );

//     channel.publish(
//       exchange,
//       routingKeyForSubscribedUser,
//       Buffer.from(JSON.stringify(message)),
//     );
//     console.log("data was sent", message);
//     setTimeout(() => {
//       connection.close();
//     }, 500);
//   } catch (error) {
//     console.log(error);
//   }
// }
// sendMail();
const sendMessage = async (routingKey, message) => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "notification_exchange";
    const exchangeType = "topic";
    await channel.assertExchange(exchange, exchangeType, { durable: true });
    channel.publish(
      exchange,
      routingKey,
      Buffer.from(JSON.stringify(message)),
      { persistent: true },
    );
    console.log(routingKey, JSON.stringify(message));
    console.log("Routing key : ", routingKey);
    console.log(message);
    setTimeout(() => {
      connection.close();
    }, 500);
  } catch (error) {
    console.log(error);
  }
};
sendMessage("order.placed", { orderId: 12345, status: "placed" });
sendMessage("payment.processed", { paymentId: 6789, status: "processsed" });
