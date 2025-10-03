import express from "express";
import ytdl from "yt-dlp-exec";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/download", async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).send("URL required");

  try {
    const info = await ytdl(url, {
      format: "mp4",
      output: "-",
      quiet: true,
    });

    res.setHeader("Content-Type", "video/mp4");
    info.stdout.pipe(res);

  } catch (err) {
    console.error(err);
    res.status(500).send("خطا در دانلود ویدیو");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
