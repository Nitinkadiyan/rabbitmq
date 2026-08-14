const amqp = require("amqplib");
require("dotenv").config();

const connectRabbitMQ = async () => {
  try {
    const connection = await amqp.connect({
      protocol: "amqp",
      hostname: process.env.RABBITMQ_HOST,
      port: Number(process.env.RABBITMQ_PORT),
      username: process.env.RABBITMQ_USERNAME,
      password: process.env.RABBITMQ_PASSWORD,
    });

    console.log("RabbitMQ connected successfully");

    const channel = await connection.createChannel();

    console.log("RabbitMQ channel created successfully");

    return { connection, channel };
  } catch (error) {
    console.error("RabbitMQ connection failed:", error.message);
  }
};

module.exports = connectRabbitMQ;