import { Model } from 'mongoose';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { Event } from './schemas/event.schema';
export declare class EventsService {
    private eventModel;
    constructor(eventModel: Model<Event>);
    create(createEventDto: CreateEventDto): Promise<import("mongoose").Document<unknown, {}, Event, {}, import("mongoose").DefaultSchemaOptions> & Event & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    findAll(): Promise<(import("mongoose").Document<unknown, {}, Event, {}, import("mongoose").DefaultSchemaOptions> & Event & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    findOne(id: string): Promise<(import("mongoose").Document<unknown, {}, Event, {}, import("mongoose").DefaultSchemaOptions> & Event & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    update(id: string, updateEventDto: UpdateEventDto): Promise<(import("mongoose").Document<unknown, {}, Event, {}, import("mongoose").DefaultSchemaOptions> & Event & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    remove(id: string): Promise<(import("mongoose").Document<unknown, {}, Event, {}, import("mongoose").DefaultSchemaOptions> & Event & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
}
