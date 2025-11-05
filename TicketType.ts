export enum TicketType {
    PRINTED = "PRINTED",
    DIGITAL = "DIGITAL",
    QR_CODE = "QR_CODE"
}

export class TicketTypeHandler {
    static generateTicketFormat(ticketType: TicketType, ticketId: string): string {
        switch (ticketType) {
            case TicketType.PRINTED:
                return `PRINTED-${ticketId}`;
            case TicketType.DIGITAL:
                return `DIGITAL-${ticketId}`;
            case TicketType.QR_CODE:
                return `QR-${ticketId}`;
            default:
                return `DEFAULT-${ticketId}`;
        }
    }

    static validateTicket(ticketFormat: string): boolean {
        return ticketFormat.includes('-') && ticketFormat.split('-').length === 2;
    }
}
