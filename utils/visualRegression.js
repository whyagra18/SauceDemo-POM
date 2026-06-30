const fs = require("fs");
const { PNG } = require("pngjs");
const pixelmatch = require("pixelmatch");

function compareImages(baseImage, newImage) {

    const img1 = PNG.sync.read(fs.readFileSync(baseImage));
    const img2 = PNG.sync.read(fs.readFileSync(newImage));

    const { width, height } = img1;

    const diff = new PNG({ width, height });

    const mismatch = pixelmatch(
        img1.data,
        img2.data,
        diff.data,
        width,
        height,
        {
            threshold: 0.1
        }
    );

    return mismatch;
}

module.exports = compareImages;