import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
export declare class EventsController {
    private readonly eventsService;
    constructor(eventsService: EventsService);
    create(createEventDto: CreateEventDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/event.schema").Event, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/event.schema").Event & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    findAll(): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/event.schema").Event, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/event.schema").Event & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    findOne(id: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/event.schema").Event, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/event.schema").Event & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    update(id: string, updateEventDto: UpdateEventDto): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/event.schema").Event, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/event.schema").Event & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
    remove(id: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/event.schema").Event, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/event.schema").Event & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | null>;
}
