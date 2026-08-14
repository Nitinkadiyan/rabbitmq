const amqp = require("amqplib");

async function sendMail() {
  try {
    console.log("hello");
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();
    const exchange = "mail_exchange";
    // const routingKeyForSubscribedUser = "send_mail.Subscribed.User";
    const routingKey = "mail";

    const message = {
      to: "rahul@gmail.com",
      from: "harish@gmail.com",
      subject: "hellomail",
      body: "helo rahaul how are you",
    };
    await channel.assertExchange(exchange, "direct", { durable: false });
    await channel.assertQueue("mail_queue", { durable: true });
    // await channel.assertQueue("subscribed_users_mail_queue", { durable: true });

    // await channel.bindQueue("subscribed_users_mail_queue",exchange,routingKeyForSubscribedUser);
    // await channel.unbindQueue("_mail_queue",exchange,routingKey);

    channel.publish(exchange, routingKey, Buffer.from(JSON.stringify(message)));
    console.log("data was sent", message);
    setTimeout(() => { 
      connection.close();
    }, 500);
  } catch (error) {
    console.log(error);
  }
}
sendMail();
