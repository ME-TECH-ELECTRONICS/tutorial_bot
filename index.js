require("dotenv").config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMessages
    ]
});

client.once('clientReady', () => {
    console.log(`Logged in as ${client.user.username}`);
});

client.on("messageCreate", message => {
    if(message.content === "Hai") {
        message.reply("Hello there!");
    }
});

client.login(process.env.TOKEN);