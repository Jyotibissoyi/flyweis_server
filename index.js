import express from "express";
import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import { leaderboardSocket } from "./src/socket/leaderboard.socket.js";
import playerScoreModel from "./src/models/playerScore.model.js";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
  transports: ["websocket", "polling"]
});
let URL = 'mongodb+srv://Jyoticoder:Jyoti2025@jyoticoder-cluster.ljxxb2x.mongodb.net/Game'
mongoose.connect(URL).then(() => {
  console.log("MongoDB connected.");
}).catch((error) => {
  console.log("mongoDb connection error", error);
});
// playerScoreModel.create([
//   {
//     "playerName": "ShadowHunter",
//     "score": 980,
//     "region": "Asia",
//     "gameMode": "Solo"
//   },
//   {
//     "playerName": "FireStorm",
//     "score": 1200,
//     "region": "Europe",
//     "gameMode": "Duo"
//   },
//   {
//     "playerName": "NightWolf",
//     "score": 860,
//     "region": "Asia",
//     "gameMode": "Solo"
//   },
//   {
//     "playerName": "ThunderX",
//     "score": 1500,
//     "region": "North America",
//     "gameMode": "Squad"
//   },
//   {
//     "playerName": "GhostRider",
//     "score": 1100,
//     "region": "Europe",
//     "gameMode": "Solo"
//   },
//   {
//     "playerName": "DragonSlayer",
//     "score": 1750,
//     "region": "Asia",
//     "gameMode": "Squad"
//   },
//   {
//     "playerName": "IronFist",
//     "score": 940,
//     "region": "South America",
//     "gameMode": "Duo"
//   },
//   {
//     "playerName": "PixelKing",
//     "score": 1320,
//     "region": "Asia",
//     "gameMode": "Solo"
//   }
// ]
// ).then((ans)=>{
// console.log(ans);
// })

io.on("connection", (socket) => {
  console.log("Player connected:", socket.id);
  leaderboardSocket(socket);
})

server.listen(3000, () => {
  console.log("Server running on port 3000");
});

export { io };