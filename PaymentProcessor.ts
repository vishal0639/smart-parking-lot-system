
class OldPaymentProcessor {
    processPayment(amountInDollars: number): void {
    }
}


export class NewPaymentProcessor {
    processPayment(amountInCents: number): void {
    }
}

export class PaymentAdapter {
    private paymentProcessor: NewPaymentProcessor;

    constructor(newPaymentProcessor: NewPaymentProcessor) {
        this.paymentProcessor = newPaymentProcessor;
    }

    processPayment(amountInDollars: number): void {
        this.paymentProcessor.processPayment(amountInDollars * 100);
    }
}

export { OldPaymentProcessor };