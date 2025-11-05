import { ParkingFloor } from "./ParkingFloor";
import { Vehicle } from "./Vehicle";
import { ParkingTicket } from "./ParkingTicket";
import { ParkingSpot } from "./ParkingSpot";
import { ParkingSpotType } from "./ParkingSpotType";
import { ID } from "./types";
import { VehicleType } from "./VehicleType";

export class EntryPanel {
  
  private getAvailableSpot(parkingFloors: ParkingFloor[], spotType: ParkingSpotType): ParkingSpot | null {
    for (const floor of parkingFloors) {
      if (!floor.getMaintenanceStatus()) {
        return floor.getAvailableParkingSpot(spotType);
      }
    }
    return null;
  }

  computeFloorToBeParkedOn(parkingFloors: ParkingFloor[]): ParkingFloor | null {
    for (const floor of parkingFloors) {
      if (!floor.getMaintenanceStatus() && !floor.isFull()) {
        return floor;
      }
    }
    return null;
  }

  getSpotToParkOn (parkingFloors: ParkingFloor[], vehicleType: VehicleType): ParkingSpot | null {
    const spotType = this.generateSpotTypeBasedOnVehicleType(vehicleType);
    return this.getAvailableSpot(parkingFloors, spotType);
  }

  generateTicket(vehicle: Vehicle, parkingFloor: ParkingFloor, parkingSpot: ParkingSpot): ParkingTicket {
    const ticketId: ID = `${vehicle.getVehicleId()}-${Date.now()}`;

    if (!parkingSpot) {
      throw new Error("No available spot on selected floor");
    }

    const parked = parkingSpot.parkVehicle(vehicle);
    if (!parked) {
      throw new Error("Failed to park on selected spot");
    }

    const ticket = new ParkingTicket(ticketId, vehicle, parkingSpot, new Date());
    return ticket;
  }

  private generateSpotTypeBasedOnVehicleType(vehicleType: VehicleType): ParkingSpotType {
    switch (vehicleType) {
      case VehicleType.MOTORCYCLE:
      case VehicleType.BICYCLE:
        return ParkingSpotType.REGULAR;
      case VehicleType.BUS:
      case VehicleType.TRUCK:
        return ParkingSpotType.REGULAR;
      case VehicleType.CAR:
      default:
        return ParkingSpotType.REGULAR;
    }
  }
}