
export enum MachineStatus {
  OPERATING = '正常運作',
  MAINTENANCE = '維修中',
  FULL = '滿箱暫停'
}

export interface RecyclingMachine {
  id: string;
  name: string;
  address: string;
  status: MachineStatus;
  capacity: number; // percentage 0-100
  brand: 'OpenPoint' | 'FamilyMart' | 'PXPay';
  city: string;
  district: string;
}

export interface UserReward {
  id: string;
  points: number;
  type: string;
  date: string;
  bottles: number;
}
