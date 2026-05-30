import { AppDataSource } from '../../config/data-source';
import { Wallet } from '../../entities/Wallet.entity';

export class WalletsDAL {
  private repository = AppDataSource.getRepository(Wallet);

  async create(walletData: Partial<Wallet>): Promise<Wallet> {
    const wallet = this.repository.create(walletData);
    return await this.repository.save(wallet);
  }

  async findById(id: string): Promise<Wallet | null> {
    return await this.repository.findOne({ where: { id } });
  }

  async findByUserId(userId: string): Promise<Wallet[]> {
    return await this.repository.find({ 
      where: { userId },
      order: { createdAt: 'DESC' }
    });
  }

  async update(id: string, walletData: Partial<Wallet>): Promise<Wallet | null> {
    await this.repository.update(id, walletData);
    return await this.findById(id);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.delete(id);
    return (result.affected ?? 0) > 0;
  }

  async findByIdAndUserId(id: string, userId: string): Promise<Wallet | null> {
    return await this.repository.findOne({ where: { id, userId } });
  }
}