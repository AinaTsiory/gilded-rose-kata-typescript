import { Item } from './item';

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;
const BACKSTAGE_DOUBLE_BELOW = 11;
const BACKSTAGE_TRIPLE_BELOW = 6;

function increaseQuality(item: Item): void {
  if (item.quality < MAX_QUALITY) {
    item.quality += 1;
  }
}

function decreaseQuality(item: Item): void {
  if (item.quality > MIN_QUALITY) {
    item.quality -= 1;
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      if (item.name != AGED_BRIE && item.name != BACKSTAGE_PASS) {
        if (item.name != SULFURAS) {
          decreaseQuality(item);
        }
      } else {
        increaseQuality(item);
        if (item.name == BACKSTAGE_PASS) {
          if (item.sellIn < BACKSTAGE_DOUBLE_BELOW) {
            increaseQuality(item);
          }
          if (item.sellIn < BACKSTAGE_TRIPLE_BELOW) {
            increaseQuality(item);
          }
        }
      }
      if (item.name != SULFURAS) {
        item.sellIn -= 1;
      }
      if (item.sellIn < 0) {
        if (item.name != AGED_BRIE) {
          if (item.name != BACKSTAGE_PASS) {
            if (item.name != SULFURAS) {
              decreaseQuality(item);
            }
          } else {
            item.quality = MIN_QUALITY;
          }
        } else {
          increaseQuality(item);
        }
      }
    }

    return this.items;
  }
}