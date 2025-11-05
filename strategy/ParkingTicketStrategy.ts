
import { Vehicle } from "../Vehicle";
import { VehicleType } from "../VehicleType";

interface IParkingTicket {
    ticketId: string;
    vehicle: Vehicle;
    entryTime: Date;
    amount: number;
}

export interface ParkingFeeStrategy {
    calculateFee(ticket: IParkingTicket): number; 
}


export class SmallFixedParkingFeeStrategy implements ParkingFeeStrategy {
    calculateFee(ticket: IParkingTicket): number {
        return 10;
    }    
}

export class MediumFixedParkingFeeStrategy implements ParkingFeeStrategy {
    calculateFee(ticket: IParkingTicket): number {
        return 20;
    }    
}

export class LargeFixedParkingFeeStrategy implements ParkingFeeStrategy {
    calculateFee(ticket: IParkingTicket): number {
        return 30;
    }    
}

export class SmallDynamicParkingFeeStrategy implements ParkingFeeStrategy {
    calculateFee(ticket: IParkingTicket): number {
        const hoursParked = (Date.now() - ticket.entryTime.getTime()) / (1000 * 60 * 60);
        return 10 + Math.ceil(hoursParked);
    }    
}

export class MediumDynamicParkingFeeStrategy implements ParkingFeeStrategy {
    calculateFee(ticket: IParkingTicket): number {
        const hoursParked = (Date.now() - ticket.entryTime.getTime()) / (1000 * 60 * 60);
        return 20 + Math.ceil(hoursParked);
    }    
}

export class LargeDynamicParkingFeeStrategy implements ParkingFeeStrategy {
    calculateFee(ticket: IParkingTicket): number {
        const hoursParked = (Date.now() - ticket.entryTime.getTime()) / (1000 * 60 * 60);
        return 30 + Math.ceil(hoursParked);
    }    
}





export class ParkingTicket implements IParkingTicket {
    ticketId: string;
    vehicle: Vehicle;
    entryTime: Date;
    amount: number;
    private feeStrategy: ParkingFeeStrategy;
    
    constructor(ticketId: string, vehicle: Vehicle, feeStrategy: ParkingFeeStrategy) {
        this.ticketId = ticketId;
        this.vehicle = vehicle;
        this.amount = 0; 
        this.entryTime = new Date();
        this.feeStrategy = feeStrategy;
    }
    
    calculateAmount(): number {
        this.amount = this.feeStrategy.calculateFee(this);
        return this.amount;
    }
    
    setFeeStrategy(feeStrategy: ParkingFeeStrategy): void {
        this.feeStrategy = feeStrategy;
    }
}


const vehicle = new Vehicle("ABC", VehicleType.CAR);
const smallFeeStrategy = new SmallFixedParkingFeeStrategy();

const ticket = new ParkingTicket("123", vehicle, smallFeeStrategy);
const calculatedAmount = ticket.calculateAmount();

