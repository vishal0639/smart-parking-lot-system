import { ParkingSpotType } from "./ParkingSpotType";

export class DisplayPanel {
    private spotAvailability: Map<ParkingSpotType, number> = new Map();

    constructor() {
        this.initializeSpotCounts();
    }

    private initializeSpotCounts(): void {
        this.spotAvailability.set(ParkingSpotType.SMALL, 0);
        this.spotAvailability.set(ParkingSpotType.MEDIUM, 0);
        this.spotAvailability.set(ParkingSpotType.LARGE, 0);
        this.spotAvailability.set(ParkingSpotType.REGULAR, 0);
        this.spotAvailability.set(ParkingSpotType.ELECTRIC, 0);
        this.spotAvailability.set(ParkingSpotType.HANDICAPPED, 0);
    }

    updateSpotAvailability(spotType: ParkingSpotType, count: number): void {
        this.spotAvailability.set(spotType, count);
    }

    incrementSpotCount(spotType: ParkingSpotType): void {
        const currentCount = this.spotAvailability.get(spotType) || 0;
        this.spotAvailability.set(spotType, currentCount + 1);
    }

    decrementSpotCount(spotType: ParkingSpotType): void {
        const currentCount = this.spotAvailability.get(spotType) || 0;
        if (currentCount > 0) {
            this.spotAvailability.set(spotType, currentCount - 1);
        }
    }

    getAvailableSpotCount(spotType: ParkingSpotType): number {
        return this.spotAvailability.get(spotType) || 0;
    }

    getAllAvailableSpots(): Map<ParkingSpotType, number> {
        return new Map(this.spotAvailability);
    }

    displayAvailability(): void {
        this.spotAvailability.forEach((count, spotType) => {
            console.log(`${spotType}: ${count} spots available`);
        });
    }
}
