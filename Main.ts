
import { ParkingLot } from "./ParkingLot";
import { ParkingFloor } from "./ParkingFloor";
import { ParkingSpot } from "./ParkingSpot";
import { Vehicle } from "./Vehicle";
import { EntryPanel } from "./EntryPanel";
import { ExitPanel } from "./ExitPanel";
import { ParkingSpotType } from "./ParkingSpotType";
import { VehicleType } from "./VehicleType";

const entryPanel = new EntryPanel();
const exitPanel = new ExitPanel();

const parkingLot = new ParkingLot(
  "PL1",
  "Downtown Parking",
  "123 Main St",
  5,
  entryPanel,
  exitPanel
);

const floor1 = new ParkingFloor("F1");
const floor2 = new ParkingFloor("F2");
const floor3 = new ParkingFloor("F3");
const floor4 = new ParkingFloor("F4");

[floor1, floor2, floor3, floor4].forEach((floor) => {
  floor.addSpot(new ParkingSpot("S1", ParkingSpotType.REGULAR));
  floor.addSpot(new ParkingSpot("S2", ParkingSpotType.REGULAR));
  floor.addSpot(new ParkingSpot("S3", ParkingSpotType.REGULAR));
  floor.addSpot(new ParkingSpot("S4", ParkingSpotType.HANDICAPPED));
});

parkingLot.addParkingFloor(floor1);
parkingLot.addParkingFloor(floor2);
parkingLot.addParkingFloor(floor3);
parkingLot.addParkingFloor(floor4);

parkingLot.initializeSpotCounts();

const vehicle1 = new Vehicle("V1", VehicleType.CAR);
const vehicle2 = new Vehicle("V2", VehicleType.TRUCK);
const vehicle3 = new Vehicle("V3", VehicleType.BUS);
const vehicle4 = new Vehicle("V4", VehicleType.MOTORCYCLE);

const ticket1 = parkingLot.parkVehicle(vehicle1);
const ticket2 = parkingLot.parkVehicle(vehicle2);
const ticket3 = parkingLot.parkVehicle(vehicle3);
const ticket4 = parkingLot.parkVehicle(vehicle4);

parkingLot.exitVehicle(ticket1);
parkingLot.exitVehicle(ticket2);
parkingLot.exitVehicle(ticket3);
parkingLot.exitVehicle(ticket4);