"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomsService = void 0;
const common_1 = require("@nestjs/common");
let RoomsService = class RoomsService {
    rooms = [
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
    create(createRoomDto) {
        const newRoom = {
            id: Date.now(),
            ...createRoomDto,
            tenantCount: 0,
            tenantName: '-',
            payments: [],
        };
        this.rooms.push(newRoom);
        return newRoom;
    }
    findAll(type, maxPrice) {
        let filteredRooms = [...this.rooms];
        if (type) {
            filteredRooms = filteredRooms.filter((r) => r.type.toLowerCase() === type.toLowerCase());
        }
        if (maxPrice) {
            filteredRooms = filteredRooms.filter((r) => r.price <= maxPrice);
        }
        return filteredRooms;
    }
    findOne(id) {
        return this.rooms.find((r) => r.id === id);
    }
    update(id, updateRoomDto) {
        const idx = this.rooms.findIndex((r) => r.id === id);
        if (idx > -1) {
            this.rooms[idx] = { ...this.rooms[idx], ...updateRoomDto };
            return this.rooms[idx];
        }
        return null;
    }
    remove(id) {
        this.rooms = this.rooms.filter((r) => r.id !== id);
        return { deleted: true };
    }
};
exports.RoomsService = RoomsService;
exports.RoomsService = RoomsService = __decorate([
    (0, common_1.Injectable)()
], RoomsService);
//# sourceMappingURL=rooms.service.js.map