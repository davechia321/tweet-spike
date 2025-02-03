// const express = require('express')
// const cors = require('cors')
// require("dotenv").config();

// const dbConnect = require('./dbConnect')
// const routers = require('./contract/routes');
// const workflowContoller = require('./contract/controllers/workflow');

// const app = express()
// app.use(cors({ 'origin': '*' }))
// app.use(express.json())
// const PORT = 9000
const { Scraper } = require("agent-twitter-client")
require("dotenv").config();

const username = process.env.TWITTER_USERNAME
const password = process.env.TWITTER_USERNAME
const email = process.env.TWITTER_EMAIL

const main = async (req, res) => {
    // await dbConnect();

    // // init
    // await workflowContoller.initConfig()
    // app.use("/api", routers);

    // app.listen(PORT, () => {
    //     console.log(`Server is running on ${PORT} port.`)
    // })

    const scraper = new Scraper();
    await scraper.login(username, password);

    const tweets = await scraper.getTweets('elonmusk', 10);

    console.log("tweets", tweets);

    // const tweetsAndReplies = scraper.getTweetsAndReplies('elonmusk');
    // const latestTweet = await scraper.getLatestTweet('elonmusk');
    // const tweet = await scraper.getTweet('1234567890123456789');
}
main();