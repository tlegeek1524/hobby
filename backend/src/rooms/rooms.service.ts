import { Injectable } from '@nestjs/common';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { Room } from './entities/room.entity';

@Injectable()
export class RoomsService {
  private rooms: Room[] = [
    {
      id: 1,
      roomNumber: '101',
      price: 3500,
      width: 25,
      type: 'Fan',
      amenities: ['ห้องน้ำในตัว', 'ตู้เสื้อผ้า'],
      tenantCount: 1,
      tenantName: 'คุณสมชาย ใจดี',
      payments: [
        { date: '2026-03-05', amount: 3500, status: 'paid' },
        { date: '2026-02-05', amount: 3500, status: 'paid' },
      ],
    },
    {
      id: 2,
      roomNumber: '201',
      price: 5500,
      width: 30,
      type: 'Air',
      amenities: ['ห้องน้ำในตัว', 'ตู้เสื้อผ้า', 'แอร์', 'เครื่องทำน้ำอุ่น'],
      tenantCount: 1,
      tenantName: 'คุณสมศรี มั่งมี',
      payments: [{ date: '2026-03-04', amount: 5500, status: 'paid' }],
    },
    {
      id: 3,
      roomNumber: '301',
      price: 5500,
      width: 30,
      type: 'Air',
      amenities: ['ห้องน้ำในตัว', 'ตู้เสื้อผ้า', 'แอร์'],
      tenantCount: 0,
      tenantName: '-',
      payments: [],
    },
  ];

  create(createRoomDto: CreateRoomDto) {
    const newRoom: Room = {
      id: Date.now(),
      ...createRoomDto,
      tenantCount: 0,
      tenantName: '-',
      payments: [],
    } as Room;
    this.rooms.push(newRoom);
    return newRoom;
  }

  findAll(type?: string, maxPrice?: number) {
    let filteredRooms = [...this.rooms];
    if (type) {
      filteredRooms = filteredRooms.filter(
        (r) => r.type.toLowerCase() === type.toLowerCase(),
      );
    }
    if (maxPrice) {
      filteredRooms = filteredRooms.filter((r) => r.price <= maxPrice);
    }
    return filteredRooms;
  }

  findOne(id: number) {
    return this.rooms.find((r) => r.id === id);
  }

  update(id: number, updateRoomDto: UpdateRoomDto) {
    const idx = this.rooms.findIndex((r) => r.id === id);
    if (idx > -1) {
      this.rooms[idx] = { ...this.rooms[idx], ...updateRoomDto };
      return this.rooms[idx];
    }
    return null;
  }

  remove(id: number) {
    this.rooms = this.rooms.filter((r) => r.id !== id);
    return { deleted: true };
  }
}
