
require("dotenv").config();

const { App, LogLevel } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true,
  logLevel: LogLevel.INFO,
});

// Compliments for the team
const compliments = [
  "You're doing an amazing job! Keep it up!",
  "Your creativity makes a difference!",
  "Your hard work is inspiring!",
  "You make teamwork better!",
  "Keep shining. You're doing great!",
  "Your ideas are valuable. Never stop sharing them!"
];

// Listen for the /compliment command
app.command("/compliment", async ({ ack, say }) => {
  console.log("Received /compliment command");
  await ack();

  // Pick a random compliment
  const randomIndex = Math.floor(Math.random() * compliments.length);
  const compliment = compliments[randomIndex];

  // Send it to the Slack channel
  await say(compliment);
});

// Start the app
(async () => {
  await app.start();
  console.log("⚡ Compliment Bot is running!");
})();
