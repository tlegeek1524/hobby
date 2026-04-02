export declare class Payment {
    date: string;
    amount: number;
    status: 'paid' | 'pending';
}
export declare class Room {
    id: number;
    roomNumber: string;
    price: number;
    width: number;
    type: 'Air' | 'Fan';
    amenities: string[];
    tenantCount: number;
    tenantName?: string;
    payments?: Payment[];
}
