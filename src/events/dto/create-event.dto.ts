import { IsString, IsNumber, IsNotEmpty } from 'class-validator';

export class CreateEventDto {
    @IsNotEmpty()
    @IsString()
    title: string;

    @IsNotEmpty()
    @IsString()
    category: string;

    @IsNotEmpty()
    @IsString()
    description: string;

    @IsNotEmpty()
    @IsString()
    duration: string;

    @IsNotEmpty()
    @IsString()
    difficulty: string;

    @IsNotEmpty()
    @IsNumber()
    fee: number;

    @IsNotEmpty()
    @IsString()
    icon: string;
}
