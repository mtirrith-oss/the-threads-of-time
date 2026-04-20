import { Vehicle } from '../App';

export type PriceScore = 'Great Deal' | 'Good Deal' | 'Fair Price' | 'High Price';

export class PricingEngine {
  /**
   * Determines the price score for a vehicle based on its specifications and market data.
   * @param vehicle The vehicle to score
   * @param marketAverage Optional market average price for this make/model
   */
  static getPriceScore(vehicle: Partial<Vehicle>, marketAverage?: number): PriceScore {
    if (!vehicle.price) return 'Fair Price';

    // If market average is provided, use it for accurate scoring
    if (marketAverage && marketAverage > 0) {
      const ratio = vehicle.price / marketAverage;
      if (ratio < 0.9) return 'Great Deal';
      if (ratio < 1.0) return 'Good Deal';
      if (ratio < 1.1) return 'Fair Price';
      return 'High Price';
    }

    // Fallback to heuristic if no market data is available
    if (!vehicle.year || !vehicle.mileage) return 'Fair Price';
    
    let baseExpectedPrice = 50000;
    const age = new Date().getFullYear() - vehicle.year;
    baseExpectedPrice *= Math.pow(0.9, age);
    const mileageDepreciation = (vehicle.mileage / 10000) * 0.05;
    baseExpectedPrice *= (1 - mileageDepreciation);

    const ratio = vehicle.price / baseExpectedPrice;
    if (ratio < 0.85) return 'Great Deal';
    if (ratio < 1.0) return 'Good Deal';
    if (ratio < 1.2) return 'Fair Price';
    return 'High Price';
  }

  /**
   * Fetches market data from the server and calculates the price score.
   */
  static async fetchAndScore(vehicle: Vehicle): Promise<PriceScore> {
    try {
      const response = await fetch(`/api/market-data?make=${encodeURIComponent(vehicle.make)}&model=${encodeURIComponent(vehicle.model)}`);
      if (!response.ok) throw new Error('Failed to fetch market data');
      const data = await response.json();
      return this.getPriceScore(vehicle, data.avg_price);
    } catch (error) {
      console.error('PricingEngine Error:', error);
      return this.getPriceScore(vehicle); // Fallback to heuristic
    }
  }

  static getBadgeColor(score: string): string {
    switch (score) {
      case 'Great Deal': return 'bg-emerald-500 text-white';
      case 'Good Deal': return 'bg-blue-500 text-white';
      case 'Fair Price': return 'bg-slate-500 text-white';
      case 'High Price': return 'bg-amber-500 text-white';
      default: return 'bg-slate-500 text-white';
    }
  }
}
