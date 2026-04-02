export class Payment {
  date: string;
  amount: number;
  status: 'paid' | 'pending';
}

export class Room {
  id: number;
  roomNumber: string;
  price: number;
  width: number;
  type: 'Air' | 'Fan';
  amenities: string[];
  tenantCount: number;
  tenantName?: string; // ชื่อผู้เช่าหลัก
  payments?: Payment[]; // ประวัติการจ่ายเงิน
}
