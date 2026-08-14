const amqp = require("amqplib");

const sendDelayedMail = async () => {
    try {
        const connection = await amqp.connect("amqp://localhost");
        const channel = await connection.createChannel();

        const delayExchange = "mail_delay_exchange";
        const delayQueue = "mail_delay_queue";

        // Create delay exchange
        await channel.assertExchange(
            delayExchange,
            "direct",
            {
                durable: true
            }
        );

        // Create delay queue
        await channel.assertQueue(
            delayQueue,
            {
                durable: true,

                arguments: {
                    // 20 seconds
                    "x-message-ttl": 20000,

                    // After 20 seconds,
                    // send message to existing mail exchange
                    "x-dead-letter-exchange": "mail_exchange",

                    // Routing key used by mail exchange
                    "x-dead-letter-routing-key": "mail"
                }
            }
        );

        // Bind delay queue to delay exchange
        await channel.bindQueue(
            delayQueue,
            delayExchange,
            "delay"
        );

        const message = {
            to: "user@example.com",
            subject: "Delayed Mail",
            body: "This mail was delayed by 20 seconds."
        };

        // Send message to delay exchange
        channel.publish(
            delayExchange,
            "delay",
            Buffer.from(JSON.stringify(message)),
            {
                persistent: true,
                contentType: "application/json"
            }
        );

        console.log("Delayed mail sent.");
        console.log("Mail will be delivered after 20 seconds.");

        setTimeout(() => {
            connection.close();
        }, 500);

    } catch (error) {
        console.error(error);
    }
};

sendDelayedMail();