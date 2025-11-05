export enum PaymentType {
    CASH = "CASH",
    CREDIT_CARD = "CREDIT_CARD",
    DEBIT_CARD = "DEBIT_CARD",
    DIGITAL_WALLET = "DIGITAL_WALLET",
    MONTHLY_PASS = "MONTHLY_PASS"
}

export class Payment {
    constructor(
        public readonly paymentId: string,
        public readonly amount: number,
        public readonly paymentType: PaymentType,
        public readonly timestamp: Date = new Date()
    ) {}

    getPaymentId(): string {
        return this.paymentId;
    }

    getAmount(): number {
        return this.amount;
    }

    getPaymentType(): PaymentType {
        return this.paymentType;
    }

    getTimestamp(): Date {
        return this.timestamp;
    }
}
