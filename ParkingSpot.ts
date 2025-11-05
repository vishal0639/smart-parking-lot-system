import { ID } from "./types";
import { ParkingSpotType } from "./ParkingSpotType";
import { Vehicle } from "./Vehicle";

export class ParkingSpot {
  private occupied: boolean = false;
  private isUnderMaintainence: boolean = false;
  private parkedVehicle: Vehicle | null = null;

  constructor(public readonly spotId: ID, public readonly spotType: ParkingSpotType) {}

  isOccupied(): boolean {
    return this.occupied;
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

  unparkVehicle(): boolean {
    return this.removeVehicle();
  }

  parkVehicle(vehicle: Vehicle): boolean {
    if (this.occupied) {
      return false;
    }
    this.parkedVehicle = vehicle;
    this.occupied = true;
    return true;
  }

  removeVehicle(): boolean {
    if (!this.occupied) {
      return false;
    }
    this.parkedVehicle = null;
    this.occupied = false;
    return true;
  }

  getSpotId(): ID {
    return this.spotId;
  }

  getSpotType(): ParkingSpotType {
    return this.spotType;
  }

  getVehicle(): Vehicle | null {
    return this.parkedVehicle;
  }
}