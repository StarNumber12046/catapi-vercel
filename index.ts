import { list } from "@vercel/blob";
import { Hono } from "hono";
import { handle } from "@hono/node-server/vercel";

const app = new Hono();

app.get("/cat", async (c) => {
  const { blobs } = await list();
  console.log(blobs);
  const randomBlob = blobs[Math.floor(Math.random() * blobs.length)];
  const blob = await fetch(randomBlob.url);
  const arrayBuffer = await blob.arrayBuffer(); // buffer it
  const buffer = Buffer.from(arrayBuffer);
  c.header("Content-Type", blob.headers.get("Content-Type") || "image/jpeg");
  return c.body(buffer);
});

app.get("/cat/list", async (c) => {
  const { blobs } = await list();
  return c.json(blobs.map((blob) => blob.url));
});

export default handle(app);
