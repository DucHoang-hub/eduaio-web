export type RoleBadgeInfo = {
  label: string;
  color: string;
};

export const getRoleLabel = (role: string | null): RoleBadgeInfo => {
  switch (role) {
    case 'ADMIN':
      return { label: 'Quản trị viên', color: 'red' };
    case 'TEACHER':
      return { label: 'Giáo viên', color: 'blue' };
    case 'STUDENT':
      return { label: 'Học viên', color: 'green' };
    case 'PARENT':
      return { label: 'Phụ huynh', color: 'purple' };
    default:
      return { label: role || 'Người dùng', color: 'default' };
  }
};
