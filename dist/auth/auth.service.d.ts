import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { TransactionsService } from '../transactions/transactions.service';
export declare class AuthService {
    private usersService;
    private jwtService;
    private transactionsService;
    constructor(usersService: UsersService, jwtService: JwtService, transactionsService: TransactionsService);
    validateUser(username: string, pass: string): Promise<any>;
    login(user: any): Promise<{
        access_token: string;
    }>;
    register(createUserDto: CreateUserDto): Promise<import("../users/schemas/user.schema").User>;
}
