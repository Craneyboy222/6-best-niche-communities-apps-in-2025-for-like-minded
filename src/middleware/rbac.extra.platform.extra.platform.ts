import { Request, Response, NextFunction } from 'express';

// test roles and permissions
const rolesPermissions = {
  admin: ['create_community', 'delete_community', 'ban_user', 'manage_posts'],
  user: ['create_post', 'vote', 'comment'],
  guest: ['view_community', 'view_post']
};

// Middleware to check if user has required permission
export const checkPermission = (requiredPermission: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user.role; // Assume user role is attached to request
    const permissions = rolesPermissions[userRole] || [];
    if (permissions.includes(requiredPermission)) {
      return next();
    }
    return res.status(403).json({ error: 'Forbidden: insufficient permissions' });
  };
};