export enum WalletType {
  CASH = 'cash',
  BANK = 'bank',
}

export interface Wallet {
  id: string;
  userId: string;
  name: string;
  type: WalletType;
  currentBalance: number;
  currency: string;
  color?: string;
  icon?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateWalletDTO {
  name: string;
  type: WalletType;
  currentBalance?: number;
  currency?: string;
  color?: string;
  icon?: string;
}

export interface UpdateWalletDTO {
  name?: string;
  type?: WalletType;
  currentBalance?: number;
  currency?: string;
  color?: string;
  icon?: string;
}