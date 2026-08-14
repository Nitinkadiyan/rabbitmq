const amqp = require("amqplib");

const receiveMail = async () => {
    try {
        const connection = await amqp.connect("amqp://localhost");
        const channel = await connection.createChannel();

        const queue = "mail_queue";

        await channel.assertQueue(queue, {
            durable: true
        });

        console.log("Waiting for mail...");

        channel.consume(queue, async (message) => {
    if (!message) return;

    try {
        const mail = JSON.parse(
            message.content.toString()
        );

        console.log("Mail received:");
        console.log(mail);

        // Simulate failure
        throw new Error("Email service unavailable");

    } catch (error) {

        console.log(
            "Email sending failed:",
            error.message
        );

        // Send failed message to retry exchange
        channel.publish(
            "mail_retry_exchange",
            "retry",
            message.content,
            {
                persistent: true,
                contentType: "application/json"
            }
        );

        console.log(
            "Message sent to retry queue."
        );

        // Remove original message from mail_queue
        channel.ack(message);
    }
});
        
    } catch (error) {
        console.error(error);
        
    }
};

receiveMail();