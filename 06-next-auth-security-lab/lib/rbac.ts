export type Role = 'user' | 'admin';

const permissionMap: Record<Role, string[]> = {
  user: ['dashboard:read'],
  admin: ['dashboard:read', 'admin:read']
};

export function hasPermission(role: Role, permission: string) {
  return permissionMap[role]?.includes(permission) ?? false;
}
