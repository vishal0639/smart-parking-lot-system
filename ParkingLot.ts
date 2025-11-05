import { ID } from "./types";
import { ParkingFloor } from "./ParkingFloor";
import { EntryPanel } from "./EntryPanel";
import { ExitPanel } from "./ExitPanel";
import { Vehicle } from "./Vehicle";
import { ParkingTicket } from "./ParkingTicket";
import { DisplayPanel } from "./DisplayPanel";
import { ParkingSpotType } from "./ParkingSpotType";
import { PaymentType } from "./Payment";

export class ParkingLot {
  private parkingFloors: ParkingFloor[] = [];
  private displayPanel: DisplayPanel;

  constructor(
    private readonly parkingLotId: ID,
    private readonly parkingLotName: string,
    private readonly address: string,
    private readonly totalFloors: number,
    private readonly entryPanel: EntryPanel,
    private readonly exitPanel: ExitPanel
  ) {
    this.displayPanel = new DisplayPanel();
  }

  isFull(): boolean {
    return this.parkingFloors.every(floor => floor.isFull());
  }

  addParkingFloor(parkingFloor: ParkingFloor): void {
    this.parkingFloors.push(parkingFloor);
  }

  parkVehicle(vehicle: Vehicle): ParkingTicket {
    const spot = this.entryPanel.getSpotToParkOn(this.parkingFloors, vehicle.getVehicleType());
    if (!spot) {
      throw new Error('No available parking spot for the given vehicle type');
    }
    const floor = this.entryPanel.computeFloorToBeParkedOn(this.parkingFloors);
    if (!floor) {
      throw new Error('No available floor for parking');
    }
    const ticket = this.entryPanel.generateTicket(vehicle, floor, spot);
    this.displayPanel.decrementSpotCount(spot.getSpotType());
    return ticket;
  }

  exitVehicle(ticket: ParkingTicket): ParkingTicket {
    const amount = this.exitPanel.calculateAmount(ticket);
    const updatedTicket = this.exitPanel.checkout(amount, PaymentType.CASH, ticket);
    this.displayPanel.incrementSpotCount(ticket.getSpot().getSpotType());
    return updatedTicket;
  }

  getDisplayPanel(): DisplayPanel {
    return this.displayPanel;
  }

  initializeSpotCounts(): void {
    const spotCounts = new Map<ParkingSpotType, number>();
    
    for (const floor of this.parkingFloors) {
      for (const spot of floor.getAllSpots()) {
        const spotType = spot.getSpotType();
        const currentCount = spotCounts.get(spotType) || 0;
        spotCounts.set(spotType, currentCount + 1);
      }
    }
    
    spotCounts.forEach((count, spotType) => {
      this.displayPanel.updateSpotAvailability(spotType, count);
    });
  }
}