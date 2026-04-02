import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { Room } from './entities/room.entity';
export declare class RoomsService {
    private rooms;
    create(createRoomDto: CreateRoomDto): Room;
    findAll(type?: string, maxPrice?: number): Room[];
    findOne(id: number): Room | undefined;
    update(id: number, updateRoomDto: UpdateRoomDto): Room | null;
    remove(id: number): {
        deleted: boolean;
    };
}
