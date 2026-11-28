import holly from "../assets/art/holly.png";
import pond from "../assets/art/pond.jpg";
import reindeerBand from "../assets/art/reindeer-band.png";
import reindeerFull from "../assets/art/reindeer-full.png";
import village from "../assets/art/village.jpg";

const previewModules = import.meta.glob("../assets/previews/*.jpg", {
  eager: true,
  import: "default",
});

const previews = new Map();
for (const [file, image] of Object.entries(previewModules)) {
  const stem = file.split("/").pop().replace(/\.jpg$/, "");
  previews.set(stem, image);
}

export function getPreview(stem) {
  const image = previews.get(stem);
  if (!image) {
    throw new Error(
      `Missing preview “${stem}”. Add src/assets/previews/${stem}.jpg (see npm run prepare-art).`,
    );
  }
  return image;
}

export const art = {
  holly,
  pond,
  reindeerBand,
  reindeerFull,
  village,
};
