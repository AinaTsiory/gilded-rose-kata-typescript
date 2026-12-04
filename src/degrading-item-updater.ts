import { BaseItemUpdater } from './base-item-updater';
import { Item } from './item';

export class DegradingItemUpdater extends BaseItemUpdater {
  constructor(private readonly dailyRate: number) {
    super();
  }

  protected updateQualityForTheDay(item: Item): void {
    this.decreaseQuality(item, this.dailyRate);
  }

  protected updateQualityOnceExpired(item: Item): void {
    this.decreaseQuality(item, this.dailyRate);
  }
}