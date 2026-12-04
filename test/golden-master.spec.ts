import { readFileSync } from 'fs';
import { join } from 'path';
import { GildedRose } from '../src/gilded-rose';
import { Item } from '../src/item';

const NAMES = [
  '+5 Dexterity Vest',
  'Aged Brie',
  'Sulfuras, Hand of Ragnaros',
  'Backstage passes to a TAFKAL80ETC concert',
];
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const DAYS = 3;
const REFERENCE = join(__dirname, 'resources', 'golden-master.txt');

function simulateOne(name: string, sellIn: number, quality: number): string {
  const item = new Item(name, sellIn, quality);
  const app = new GildedRose([item]);
  let line = `${name}, ${sellIn}, ${quality}`;
  for (let day = 1; day <= DAYS; day++) {
    app.updateQuality();
    line += ` -> ${item.sellIn},${item.quality}`;
  }
  return line + '\n';
}

function simulate(): string {
  let out = '';
  for (const name of NAMES) {
    for (let sellIn = -2; sellIn <= 15; sellIn++) {
      for (let quality = 0; quality <= 50; quality++) {
        out += simulateOne(name, sellIn, quality);
      }
    }
  }
  for (let sellIn = -2; sellIn <= 15; sellIn++) {
    out += simulateOne(SULFURAS, sellIn, 80);
  }
  return out;
}

it('behavior matches the golden master', () => {
  const expected = readFileSync(REFERENCE, 'utf8').replace(/\r\n/g, '\n');
  expect(simulate()).toBe(expected);
});