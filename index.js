import fs from 'fs';
import {PNG} from 'pngjs';
import pixelmatch from 'pixelmatch';

let currentDate = new Date();
let isoDate = currentDate.toISOString().substring(0,19);

const img1 = PNG.sync.read(fs.readFileSync('img1.png'));
const img2 = PNG.sync.read(fs.readFileSync('img2.png'));
const {width, height} = img1;
const diff = new PNG({width, height});

pixelmatch(img1.data, img2.data, diff.data, width, height, {threshold: 0.1});

fs.writeFileSync(`diff_${isoDate}.png`, PNG.sync.write(diff));