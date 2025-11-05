# Smart Parking Lot System - Low Level Design

## Problem Statement
Design a Parking Lot System

## Steps to Design a LLD

### Stage 1: Requirement Gathering

**System Requirements:**
- **Fully Automated:** Yes
- **Ticket Counter:** Yes, at entry gate
- **Vehicle Types Support:** Yes
  - 4W: Cars, buses
  - 2W: Bikes, bicycle
- **Total Capacity:** 100
- **Entry and Exit Points:** One entry and one exit point
- **Multiple Floors Support:** Yes
- **Parking Spot Algorithm:** No fancy algorithm
- **Parking Fee Calculation Based On:**
  - Size
  - VehicleType
  - Weight of the vehicle
  - Duration
  - Monthly Pass
- **Payment Types Support:** Yes
- **Ticket Types:** Printed Ticket
- **User Management:** No

**Non-Functional Requirements:**
- Should show availability of spots in parking lot
- No emergency support required
- Scalable, modular, low coupling architecture

### Stage 2: Identifying System Entities

**Core Entities:**
- Vehicle
- ParkingSpot
- ParkingSpotType
- EntryPanel
- ExitPanel
- Floor
- Payment
- Ticket
- TicketType
- ParkingLot
- VehicleType
- DisplayPanel

## Entity Relationships

### Vehicle
- Independent entity

### ParkingSpot
- **HAS-A (Weak)** relationship with Vehicle

### ParkingFloor
- **HAS-A (Strong)** relationship with ParkingSpot

### EntryPanel
- **USES-A** relationship with Vehicle
- **USES-A** parkingFloor for availability
- **USES-A** Ticket

### ExitPanel
- **USES-A** Vehicle
- **USES-A** Ticket
- **USES-A** ParkingFloor
- **HAS-A (Strong)** PaymentProcessor

### ParkingTicket
- **HAS-A (weak)** Vehicle
- **HAS-A (weak)** ParkingSpot (Simple approach: assign spot during entry only)
- **HAS-A (weak)** ParkingFloor

### PaymentProcessor
- Independent service component

### ParkingLot
- **HAS-A (Strong)** ParkingFloor
- **HAS-A (Strong)** DisplayPanel
- **USES-A** ParkingTicket
- **USES-A** Vehicle
- **HAS-A (Strong)** EntryPanel
- **HAS-A (Strong)** ExitPanel

## Attributes and Methods

### Vehicle
**Attributes:**
- id
- type

### ParkingSpot
**Attributes:**
- id
- size: ENUM[small, medium, large]
- isOccupied: Boolean
- isUnderMaintenance: Boolean
- parkedVehicle

**Methods:**
- parkVehicle(vehicle): Boolean
- unparkVehicle()
- underMaintenance()
- isActive()

### ParkingFloor
**Attributes:**
- id
- parkingSpots: List
- isUnderMaintenance: Boolean

**Methods:**
- getAvailableParkingSpot(ParkingSpotType): ParkingSpot | null
- underMaintenance()
- isActive()
- unparkVehicle(ParkingSpot)

### EntryPanel
**Attributes:**
- id

**Methods:**
- computeFloorToBeParkedOn(parkingFloors): ParkingFloor
- getSpotToParkOn(parkingFloors, parkingSpotType): ParkingSpot
- generateTicket(vehicle, parkingFloor, parkingSpot): ParkingTicket
- generateSpotTypeBasedOnVehicleType(Vehicle): ParkingSpotType

### ExitPanel
**Attributes:**
- id
- paymentProcessor

**Methods:**
- calculateAmount(ParkingTicket): int
- checkout(amount, paymentType, ticket): Ticket

### ParkingTicket
**Attributes:**
- entryTime
- exitTime
- ticketId
- amount
- paid
- parkingFloor
- parkingSpot
- vehicle
- paymentPlan

**Methods:**
- calculateAmountToBePaid()
- signTicket()

### Payment
**Attributes:**
- type

### ParkingLot
**Methods:**
- parkVehicle(vehicle): Ticket
- exitVehicle(ticket): Ticket

## Display Panel Strategy

**Approach 2 (Compute Efficient):**
At the ParkingLot level, keep track of all types of spots in a hashmap:
- Small: 5
- Medium: 10  
- Large: 7

**ParkingLot Operations:**
- **ParkVehicle:** Once vehicle is parked, decrease count of relevant slot by 1
- **ExitVehicle:** Once amount is paid, increase count of relevant slot by 1

## Architecture Principles
- **Scalable:** Modular design allows easy expansion
- **Modular:** Each component has single responsibility
- **Low Coupling:** Entities interact through well-defined interfaces
