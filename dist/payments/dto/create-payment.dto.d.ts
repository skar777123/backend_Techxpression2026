export declare class CreatePaymentOrderDto {
    eventId: string;
    amount: number;
}
export declare class VerifyPaymentDto {
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
    eventId: string;
}
