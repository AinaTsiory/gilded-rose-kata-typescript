import { Item } from './item';
import { ItemUpdaterFactory } from './item-updater-factory';

export class GildedRose {
  private readonly updaterFactory = new ItemUpdaterFactory();

  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    if (items === null) {
      throw new TypeError('items is required');
    }
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      this.updaterFactory.updaterFor(item).update(item);
    }
    return this.items;
  }
}