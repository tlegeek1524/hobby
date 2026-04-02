export declare class CreateRoomDto {
    roomNumber: string;
    price: number;
    width: number;
    type: 'Air' | 'Fan';
    amenities: string[];
    tenantCount?: number;
}
