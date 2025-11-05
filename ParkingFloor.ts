import { ParkingSpot } from "./ParkingSpot";
import { ParkingSpotType } from "./ParkingSpotType";
import { ID } from "./types";

export class ParkingFloor {
  private spots: ParkingSpot[] = [];
  private readonly floorId: ID;
  private isUnderMaintainence: boolean = false;

  constructor(floorId: ID) {
    this.floorId = floorId;
  }

  addSpot(spot: ParkingSpot): void {
    this.spots.push(spot);
  }

  getAvailableParkingSpot(spotType: ParkingSpotType): ParkingSpot | null {
    for (const spot of this.spots) {
        if (spot.getSpotType() === spotType && !(spot.isOccupied() || spot.getMaintenanceStatus())) {
          return spot;
        }
      }
      return null;
  }

  unparkVehicle(parkingSpot: ParkingSpot): boolean {
    if (!parkingSpot.isOccupied()) {
      return false;
    }

    return parkingSpot.removeVehicle();
  }

  underMaintenance(): boolean {
    return this.isUnderMaintainence = true;
  }

  isActive(): boolean {
    return !this.isUnderMaintainence;
  }

  getMaintenanceStatus(): boolean {
    return this.isUnderMaintainence;
  }


  isFull(): boolean {
    return this.spots.length > 0 && this.spots.every((s) => s.isOccupied());
  }

  getFloorId(): ID {
    return this.floorId;
  }

  getAllSpots(): ParkingSpot[] {
    return this.spots.slice();
  }
}