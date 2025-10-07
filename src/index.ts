import express from "express";
import { PrismaClient } from "@prisma/client";
const app = express();

const client = new PrismaClient();
app.get("/", async(req, res) => {
    const data = await client.user.findMany()

  res.json({data});
});
app.post("/", async (req, res) => {
  await client.user.create({
    data: {
      username: Math.random().toString(),
      password: Math.random().toString(),
    },
  });
  res.json({ msg: "post end point " });
});

app.listen(3000, () => {
  console.log("app is running ");
});
