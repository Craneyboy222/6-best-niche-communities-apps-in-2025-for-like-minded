import { User, Community } from '../models';
import { Request, Response, NextFunction } from 'express';

class AdminService {
  static async assignRole(userId: number, role: string): Promise<void> {
    const user = await User.findByPk(userId);
    if (!user) throw new Error('User not found');
    user.role = role;
    await user.save();
  }

  static async manageCommunity(communityId: number, action: string): Promise<void> {
    const community = await Community.findByPk(communityId);
    if (!community) throw new Error('Community not found');
    if (action === 'delete') await community.destroy();
    else throw new Error('Invalid action');
  }
}

export default AdminService;