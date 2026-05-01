const { Client, GatewayIntentBits } = require('discord.js');
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ] 
});

client.on('ready', () => {
    console.log(`Duncan is online as ${client.user.tag}`);
});

client.on('messageCreate', message => {
    if (message.author.bot) return;
    
    if (message.content.toLowerCase() === '!ping') {
        message.reply('Pong! Duncan is alive 👑');
    }
});

client.login(process.env.TOKEN);
