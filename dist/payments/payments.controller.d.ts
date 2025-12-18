import { PaymentsService } from './payments.service';
import { CreatePaymentOrderDto, VerifyPaymentDto } from './dto/create-payment.dto';
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    createOrder(req: any, createPaymentDto: CreatePaymentOrderDto): Promise<import("razorpay/dist/types/orders").Orders.RazorpayOrder>;
    verifyPayment(req: any, verifyPaymentDto: VerifyPaymentDto): Promise<{
        status: string;
        message: string;
    }>;
}
