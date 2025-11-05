import { ParkingTicket } from "./ParkingTicket";
import { ParkingFloor } from "./ParkingFloor";
import { PaymentAdapter, NewPaymentProcessor } from "./PaymentProcessor";
import { PaymentType } from "./Payment";

export class ExitPanel {
  private readonly hourlyRate: number = 5;
  private paymentProcessor: PaymentAdapter;

  constructor() {
    const newProcessor = new NewPaymentProcessor();
    this.paymentProcessor = new PaymentAdapter(newProcessor);
  }

  calculateAmount(ticket: ParkingTicket): number {
    const exitTime = new Date();
    return this.calculateParkingFee(ticket.getEntryTime(), exitTime);
  }

  checkout(amount: number, paymentType: PaymentType, ticket: ParkingTicket): ParkingTicket {
    if (ticket.isPaid()) {
      return ticket;
    }

    this.paymentProcessor.processPayment(amount);
    ticket.signTicket();
    ticket.setAmount(amount);
    
    const spot = ticket.getSpot();
    spot.removeVehicle();

    return ticket;
  }

  private calculateParkingFee(entryTime: Date, exitTime: Date): number {
    const hours = this.getHoursBetween(entryTime, exitTime);
    return Math.ceil(hours) * this.hourlyRate;
  }

  private getHoursBetween(start: Date, end: Date): number {
    const diffMs = end.getTime() - start.getTime();
    return diffMs / (1000 * 60 * 60);
  }
}
