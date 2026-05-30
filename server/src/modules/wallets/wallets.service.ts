// server/src/modules/wallets/wallets.service.ts

import { WalletsDAL } from './wallets.dal';
import { Wallet, WalletType } from '../../entities/Wallet.entity';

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

export class WalletsService {
  private dal = new WalletsDAL();

  async createWallet(userId: string, data: CreateWalletDTO): Promise<Wallet> {
    const walletData = {
      ...data,
      userId,
      currentBalance: data.currentBalance || 0,
      currency: data.currency || 'ILS',
    };

    return await this.dal.create(walletData);
  }

  async getUserWallets(userId: string): Promise<Wallet[]> {
    return await this.dal.findByUserId(userId);
  }

  async getWalletById(walletId: string, userId: string): Promise<Wallet> {
    const wallet = await this.dal.findByIdAndUserId(walletId, userId);
    
    if (!wallet) {
      throw new Error('Wallet not found or unauthorized');
    }

    return wallet;
  }

  async updateWallet(
    walletId: string, 
    userId: string, 
    data: UpdateWalletDTO
  ): Promise<Wallet> {
    // ודא שהארנק שייך למשתמש
    await this.getWalletById(walletId, userId);

    const updatedWallet = await this.dal.update(walletId, data);
    
    if (!updatedWallet) {
      throw new Error('Failed to update wallet');
    }

    return updatedWallet;
  }

  async deleteWallet(walletId: string, userId: string): Promise<void> {
    // ודא שהארנק שייך למשתמש
    await this.getWalletById(walletId, userId);

    const deleted = await this.dal.delete(walletId);
    
    if (!deleted) {
      throw new Error('Failed to delete wallet');
    }
  }
}