"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const Razorpay = require("razorpay");
const crypto = __importStar(require("crypto"));
const payment_schema_1 = require("./schemas/payment.schema");
const config_1 = require("@nestjs/config");
const users_service_1 = require("../users/users.service");
const transactions_service_1 = require("../transactions/transactions.service");
let PaymentsService = class PaymentsService {
    paymentModel;
    configService;
    usersService;
    transactionsService;
    razorpayInstance;
    constructor(paymentModel, configService, usersService, transactionsService) {
        this.paymentModel = paymentModel;
        this.configService = configService;
        this.usersService = usersService;
        this.transactionsService = transactionsService;
        this.razorpayInstance = new Razorpay({
            key_id: this.configService.get('RAZORPAY_KEY_ID') || 'YOUR_KEY_ID',
            key_secret: this.configService.get('RAZORPAY_KEY_SECRET') || 'YOUR_KEY_SECRET',
        });
    }
    async createOrder(userId, eventId, amount) {
        const options = {
            amount: amount * 100,
            currency: 'INR',
            receipt: `receipt_order_${Date.now()}`,
        };
        try {
            const order = await this.razorpayInstance.orders.create(options);
            const newPayment = new this.paymentModel({
                razorpayOrderId: order.id,
                amount: amount,
                currency: 'INR',
                status: 'pending',
                userId,
                eventId,
            });
            await newPayment.save();
            await this.transactionsService.create(userId, 'PAYMENT', 'INITIATED', { orderId: order.id, amount, eventId });
            return order;
        }
        catch (error) {
            await this.transactionsService.create(userId, 'PAYMENT', 'INITIATION_FAILED', { error: error.message, eventId }, 'FAILED');
            throw new common_1.BadRequestException('Could not create Razorpay order');
        }
    }
    async verifyPayment(userId, verifyPaymentDto) {
        const { razorpayOrderId, razorpayPaymentId, razorpaySignature, eventId } = verifyPaymentDto;
        const body = razorpayOrderId + '|' + razorpayPaymentId;
        const expectedSignature = crypto
            .createHmac('sha256', this.configService.get('RAZORPAY_KEY_SECRET') || 'YOUR_KEY_SECRET')
            .update(body.toString())
            .digest('hex');
        if (expectedSignature === razorpaySignature) {
            await this.paymentModel.findOneAndUpdate({ razorpayOrderId: razorpayOrderId }, {
                razorpayPaymentId,
                razorpaySignature,
                status: 'success'
            });
            await this.usersService.addEventToUser(userId, eventId);
            await this.transactionsService.create(userId, 'PAYMENT', 'SUCCESS', { razorpayPaymentId, eventId, amount: 0 });
            await this.transactionsService.create(userId, 'EVENT', 'REGISTERED', { eventId, paymentId: razorpayPaymentId });
            return { status: 'success', message: 'Payment verified and User registered' };
        }
        else {
            await this.paymentModel.findOneAndUpdate({ razorpayOrderId: razorpayOrderId }, { status: 'failed' });
            await this.transactionsService.create(userId, 'PAYMENT', 'FAILED', { razorpayOrderId, reason: 'Invalid Signature' }, 'FAILED');
            throw new common_1.BadRequestException('Invalid signature');
        }
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(payment_schema_1.Payment.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        config_1.ConfigService,
        users_service_1.UsersService,
        transactions_service_1.TransactionsService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map