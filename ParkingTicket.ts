
import { Vehicle } from './Vehicle';
import { ParkingSpot } from './ParkingSpot';
import { ParkingFloor } from './ParkingFloor';
import { ID } from './types';

export class ParkingTicket {
    public ticketId: ID;
    public vehicle: Vehicle;
    public spot: ParkingSpot;
    public parkingFloor: ParkingFloor;
    public entryTime: Date;
    public exitTime: Date | null = null;
    public amount: number = 0;
    public paid: boolean = false;
    public paymentPlan: string | null = null;

    constructor(ticketId: ID, vehicle: Vehicle, spot: ParkingSpot, entryTime: Date, parkingFloor?: ParkingFloor) {
        this.ticketId = ticketId;
        this.vehicle = vehicle;
        this.spot = spot;
        this.parkingFloor = parkingFloor as ParkingFloor;
        this.entryTime = entryTime;
    }

    getTicketId(): ID {
        return this.ticketId;
    }

    getVehicle(): Vehicle {
        return this.vehicle;
    }

    getSpot(): ParkingSpot {
        return this.spot;
    }

    getEntryTime(): Date {
        return this.entryTime;
    }

    getExitTime(): Date | null {
        return this.exitTime;
    }

    setExitTime(exitTime: Date): void {
        this.exitTime = exitTime;
    }

    getAmount(): number {
        return this.amount;
    }

    setAmount(amount: number): void {
        this.amount = amount;
    }

    isPaid(): boolean {
        return this.paid;
    }

    setPaid(paid: boolean): void {
        this.paid = paid;
    }

    calculateAmountToBePaid(): number {
        const hours = Math.ceil((Date.now() - this.entryTime.getTime()) / (1000 * 60 * 60));
        this.amount = hours * 5;
        return this.amount;
    }

    signTicket(): void {
        this.paid = true;
    }
}

export class ParkingTicketBuilder {
    private ticketId?: ID;
    private vehicle?: Vehicle;
    private spot?: ParkingSpot;
    private entryTime?: Date;
    private exitTime?: Date | null = null;
    private amount?: number = 0;
    private paid?: boolean = false;

    setTicketId(ticketId: ID): ParkingTicketBuilder {
        this.ticketId = ticketId;
        return this;
    }

    setVehicle(vehicle: Vehicle): ParkingTicketBuilder {
        this.vehicle = vehicle;
        return this;
    }

    setSpot(spot: ParkingSpot): ParkingTicketBuilder {
        this.spot = spot;
        return this;
    }

    setEntryTime(entryTime: Date): ParkingTicketBuilder {
        this.entryTime = entryTime;
        return this;
    }

    setExitTime(exitTime: Date): ParkingTicketBuilder {
        this.exitTime = exitTime;
        return this;
    }

    setAmount(amount: number): ParkingTicketBuilder {
        this.amount = amount;
        return this;
    }

    setPaidStatus(paid: boolean): ParkingTicketBuilder {
        this.paid = paid;
        return this;
    }

    build(): ParkingTicket {
        if (!this.ticketId || !this.vehicle || !this.spot || !this.entryTime) {
            throw new Error('Missing required fields: ticketId, vehicle, spot, and entryTime are required');
        }
        
        const ticket = new ParkingTicket(this.ticketId, this.vehicle, this.spot, this.entryTime);
        if (this.exitTime !== undefined && this.exitTime !== null) ticket.setExitTime(this.exitTime);
        if (this.amount !== undefined) ticket.setAmount(this.amount);
        if (this.paid !== undefined) ticket.setPaid(this.paid);
        
        return ticket;
    }
}