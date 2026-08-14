const amqp = require("amqplib");

const sendNotification = async (headers, message) => {
    try {
        const connection = await amqp.connect("amqp://localhost");
        const channel = await connection.createChannel();

        const exchange = "header_exchange";
        const exchangeType = "headers";

        await channel.assertExchange(exchange, exchangeType, {
            durable: true
        });

        channel.publish(
            exchange,
            "",
            Buffer.from(message),
            {
                headers: headers,
                persistent: true
            }
        );

        console.log("Notification sent with headers:", headers);

        setTimeout(() => {
            connection.close();
        }, 500);
    } catch (error) {
        console.log(error);
    }
};

const headers = {
    "notification-type": "new_video",
    "content-type": "video"
};

sendNotification(
    headers,
    "New music video uploaded"
);
// sendNotification(
//   {
//     "x-match": "all",
//     "notification-type": "live_stream",
//     "content-type": "gaming",
//   },
//   "Gaming live started",
// );
// sendNotification(
//   {
//     "x-match": "any",
//     "notification-type-comment": "comment",
//     "content-type": "vlog",
//   },
//   "Someone commented on your vlog",
// );
