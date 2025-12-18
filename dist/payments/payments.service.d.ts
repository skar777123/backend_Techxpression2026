import { Model } from 'mongoose';
import { PaymentDocument } from './schemas/payment.schema';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { TransactionsService } from '../transactions/transactions.service';
export declare class PaymentsService {
    private paymentModel;
    private configService;
    private usersService;
    private transactionsService;
    private razorpayInstance;
    constructor(paymentModel: Model<PaymentDocument>, configService: ConfigService, usersService: UsersService, transactionsService: TransactionsService);
    createOrder(userId: string, eventId: string, amount: number): Promise<import("razorpay/dist/types/orders").Orders.RazorpayOrder>;
    verifyPayment(userId: string, verifyPaymentDto: any): Promise<{
        status: string;
        message: string;
    }>;
}
