import sharp from "sharp";
import fs from "fs";

const files = [
  "employee-transportation.webp",
  "bus-shuttle-transport.webp",
  "event-transportation.webp",
  "airport-transfers.webp",
  "chauffeur-luxury-travel.webp",
  "rent-a-car.webp",
];

for (const f of files) {
  const p = "public/images/services/" + f;
  const stat = fs.statSync(p);
  const m = await sharp(p).metadata();
  console.log(f.padEnd(30), (stat.size / 1024).toFixed(1) + " KB", `${m.width}x${m.height}`, m.format);
}
