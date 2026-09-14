# Permission-Based Menu Implementation untuk TEACHER Role

## 📋 Overview

Ini adalah implementasi Permission-based Dynamic Menu Filter untuk role TEACHER di EduAio Web App.

### Fitur Utama:
✅ Menu berbeda tùy theo role (ADMIN vs TEACHER)  
✅ Filter menu item dựa trên permissions  
✅ Dễ mở rộng cho role lain (STUDENT, PARENT)  
✅ Mock data dengan permissions khác nhau  

---

## 🔧 Komponen yang Diubah

### 1. **Auth Types** (`src/features/auth/types/auth.types.ts`)
- ✅ Thêm `permissionCodes?: string[]` vào `AuthLoginResponse`

### 2. **Auth Store** (`src/features/auth/stores/auth.store.ts`)
- ✅ Thêm `permissions: string[]` field ke AuthState
- ✅ Update `setAuth()` để set permissions từ response
- ✅ Update `logout()` để clear permissions
- ✅ Persist permissions vào localStorage

### 3. **Permission Utils** (`src/utils/permission.ts` - NEW FILE)
- ✅ `hasAllPermissions()` - Check user có TẤT CẢ required permissions
- ✅ `hasAnyPermission()` - Check user có BẤT KỲ required permission
- ✅ `filterMenuByPermissions()` - Filter menu items dựa trên permissions

### 4. **Menu Constants** (`src/constants/menu.constants.tsx`)
- ✅ Tách thành `ADMIN_MENU` và `TEACHER_MENU`
- ✅ Thêm `requiredPermissions` field cho mỗi menu item
- ✅ Thêm icons từ Ant Design cho TEACHER menu

### 5. **AppSidebarMenu** (`src/components/AppSidebarMenu/AppSidebarMenu.tsx`)
- ✅ Lấy `role` và `permissions` từ auth store
- ✅ Chọn menu dựa trên role (`useMemo`)
- ✅ Filter menu dựa trên permissions (`useMemo`)
- ✅ Render filtered menu items

### 6. **Mock Data** (`src/mocks/auth/index.ts`)
- ✅ Thêm `permissionCodes` cho ADMIN login
- ✅ Thêm `permissionCodes` cho TEACHER login
- ✅ Thêm `permissionCodes` cho STUDENT login

---

## 🧪 Testing Instructions

### Test Case 1: Login as TEACHER (Full Permissions)

**Step:**
1. Buka login page
2. Username: `teacher`  
   Password: `123456`
3. Nhấn Login

**Expected Result:**
- ✅ Redirect to `/teacher/home`
- ✅ Sidebar hiển thị TEACHER_MENU:
  - 🏠 Trang chủ
  - 📚 Lớp học (CLASS.VIEW ✅)
  - 📄 Tài liệu & Bài tập (MATERIAL.VIEW ✅)
  - 👥 Học sinh (STUDENT.VIEW ✅)
  - 💬 Tin nhắn (CHAT.VIEW ✅)
  - 📋 Nhật ký hoạt động (ACTIVITY.VIEW ✅)
- ❌ Menu "Người dùng", "Phân quyền", "Báo cáo" KHÔNG hiển thị
- ✅ Permissions in console: 
  ```
  CLASS.VIEW, CLASS.CREATE, CLASS.EDIT, MATERIAL.VIEW, 
  MATERIAL.CREATE, MATERIAL.EDIT, STUDENT.VIEW, 
  CHAT.VIEW, ACTIVITY.VIEW
  ```

### Test Case 2: Login as ADMIN

**Step:**
1. Buka login page
2. Username: `admin`  
   Password: `123456`
3. Nhấn Login

**Expected Result:**
- ✅ Redirect to `/`
- ✅ Sidebar hiển thị ADMIN_MENU:
  - 🏠 Trang chủ
  - 👥 Người dùng (USER.VIEW ✅)
  - 🔐 Phân quyền (PERMISSION.VIEW ✅)
  - 📋 Nhật ký hoạt động (ACTIVITY.VIEW ✅)
  - 📊 Báo cáo hệ thống (REPORT.VIEW ✅)
- ❌ Menu TEACHER (Lớp học, Tài liệu, Học sinh, Tin nhắn) KHÔNG hiển thị

### Test Case 3: Permission Filtering (Advanced)

**Setup (sửa `src/mocks/auth/index.ts`):**
```typescript
// For TEACHER, comment out 'CHAT.VIEW' permission
permissionCodes: [
  'CLASS.VIEW',
  'CLASS.CREATE',
  'CLASS.EDIT',
  'MATERIAL.VIEW',
  // 'CHAT.VIEW',  ← Comment lại
  'ACTIVITY.VIEW',
],
```

**Step:**
1. Login as teacher
2. Check sidebar

**Expected Result:**
- ✅ Menu không có "💬 Tin nhắn" (CHAT.VIEW bị loại)
- ✅ Còn lại tất cả menu khác

---

## 📊 Permission Mapping

### ADMIN Permissions
```
USER.VIEW              → Xem danh sách người dùng
USER.CREATE            → Tạo người dùng
USER.EDIT              → Chỉnh sửa người dùng
USER.DELETE            → Xóa người dùng
PERMISSION.VIEW        → Xem phân quyền
PERMISSION.EDIT        → Chỉnh sửa phân quyền
ACTIVITY.VIEW          → Xem nhật ký hoạt động
REPORT.VIEW            → Xem báo cáo
```

### TEACHER Permissions
```
CLASS.VIEW             → Xem lớp học
CLASS.CREATE           → Tạo lớp học mới
CLASS.EDIT             → Chỉnh sửa thông tin lớp
MATERIAL.VIEW          → Xem tài liệu & bài tập
MATERIAL.CREATE        → Tạo bài tập mới
MATERIAL.EDIT          → Chỉnh sửa bài tập
STUDENT.VIEW           → Xem danh sách học sinh
CHAT.VIEW              → Xem tin nhắn
ACTIVITY.VIEW          → Xem nhật ký hoạt động
```

---

## 🔄 Flow Diagram

```
┌─────────────────────────────────────┐
│ USER LOGIN (teacher/teacher@...)    │
└─────────────────┬───────────────────┘
                  │
                  ▼
        ┌──────────────────────┐
        │ POST /auth/login     │
        └──────────────┬───────┘
                       │
                       ▼
    ┌──────────────────────────────────┐
    │ Mock Response:                   │
    │ {                                │
    │   accessToken: "...",            │
    │   user: { role: 'TEACHER' },     │
    │   permissionCodes: [...]  ← KEY! │
    │ }                                │
    └──────────────┬────────────────────┘
                   │
                   ▼
      ┌────────────────────────────┐
      │ Auth Store: setAuth()      │
      │ - Set permissions in store │
      │ - Persist to localStorage  │
      └────────────┬───────────────┘
                   │
                   ▼
       ┌─────────────────────────┐
       │ Redirect to /teacher/.. │
       │ TeacherLayout mounted   │
       └────────────┬────────────┘
                    │
                    ▼
         ┌──────────────────────────────┐
         │ AppSidebarMenu mounts:       │
         │ 1. Get role from store ✅    │
         │ 2. Select TEACHER_MENU       │
         │ 3. Get permissions from ✅   │
         │ 4. Filter menu items         │
         │ 5. Render filtered menu      │
         └──────────────────────────────┘
                    │
                    ▼
      ┌────────────────────────────────┐
      │ RESULT: Sidebar với menu        │
      │ • Trang chủ ✅                 │
      │ • Lớp học ✅ (CLASS.VIEW)      │
      │ • Tài liệu ✅ (MATERIAL.VIEW)  │
      │ • Học sinh ✅ (STUDENT.VIEW)   │
      │ • Tin nhắn ✅ (CHAT.VIEW)      │
      │ • Nhật ký ✅ (ACTIVITY.VIEW)   │
      └────────────────────────────────┘
```

---

## 🛠️ Mở Rộng cho Role Khác

### Thêm STUDENT Menu (không có sidebar):
```typescript
// src/constants/menu.constants.tsx
export const STUDENT_MENU: MenuItem[] = []; // Trống - không hiển thị sidebar

// src/components/AppSidebarMenu/AppSidebarMenu.tsx
switch (role) {
  case 'TEACHER':
    return TEACHER_MENU;
  case 'STUDENT':
    return STUDENT_MENU; // Trống
  case 'ADMIN':
    return ADMIN_MENU;
}
```

### Thêm PARENT Menu:
```typescript
// src/constants/menu.constants.tsx
export const PARENT_MENU: MenuItem[] = [
  {
    key: '/parent/home',
    icon: <DesktopOutlined />,
    label: <Link to="/parent/home">Trang chủ</Link>,
    requiredPermissions: [],
  },
  {
    key: '/parent/children',
    icon: <UsergroupAddOutlined />,
    label: <Link to="/parent/children">Con em</Link>,
    requiredPermissions: ['CHILD.VIEW'],
  },
];

// Mock data: add PARENT login
if (account === 'parent' || account === 'parent@test.com') {
  permissionCodes: ['CHILD.VIEW', 'GRADE.VIEW'];
}
```

---

## 📝 Architecture Notes

### Permission Check Logic
- **AND logic**: User phải có **TẤT CẢ** required permissions
  ```typescript
  ['CLASS.VIEW', 'CLASS.EDIT'] → User cần có cả 2
  ```

- **Không cần permission**: Mặc định `requiredPermissions: []`
  ```typescript
  Menu item "Trang chủ" → Luôn hiển thị
  ```

### Performance Optimization
- ✅ `useMemo` cho selectedMenu - không recalculate khi props thay đổi
- ✅ `useMemo` cho filteredMenu - cache result, chỉ update khi role/permissions thay đổi
- ✅ `memo()` wrapper cho AppSidebarMenu component

### TypeScript Safety
- ✅ Type định nghĩa rõ ràng cho `requiredPermissions`
- ✅ ESLint safe - không `any` type không cần thiết
- ✅ Proper type inference cho menu items

---

## 🐛 Debugging Tips

### Check Current Permissions:
```javascript
// In browser console
localStorage.getItem('auth') // Check persisted auth state
// Output: {"permissions": ["CLASS.VIEW", ...]}
```

### Check Selected Menu:
```javascript
// In AppSidebarMenu component, add console.log:
console.log('Role:', role);
console.log('Selected Menu:', selectedMenu);
console.log('Permissions:', permissions);
console.log('Filtered Menu:', filteredMenu);
```

### Check Mock Response:
- Open Network tab
- Login as teacher
- Check /auth/login response
- Verify `permissionCodes` field exists

---

## ✅ Checklist

- [x] Auth types updated dengan permissionCodes
- [x] Auth store lưu permissions
- [x] Permission utils dibuat
- [x] Menu constants tách ADMIN vs TEACHER
- [x] AppSidebarMenu filter berdasarkan permissions
- [x] Mock data dengan permissions
- [x] Utils exported dari index
- [x] Testing documentation

---

## 🚀 Production Checklist

Sebelum deploy ke production:

1. **Backend API Check**
   - [ ] Login endpoint trả về `permissionCodes`
   - [ ] GET /profile endpoint trả về permissions
   - [ ] Validate permissions berdasarkan user role

2. **Frontend Validation**
   - [ ] Test dengan berbagai user roles
   - [ ] Test dengan permissions yang berbeda
   - [ ] Test refresh page - permissions persist
   - [ ] Test logout - permissions clear

3. **Security**
   - [ ] Backend SELALU validate permissions
   - [ ] Frontend hanya untuk UX (menampilkan/menyembunyikan menu)
   - [ ] Jangan percaya permissions dari frontend
   - [ ] Log unauthorized access attempts

4. **Monitoring**
   - [ ] Log permission changes
   - [ ] Monitor failed permission checks
   - [ ] Alert pada suspicious activity

---

**Dibuat:** 2026-09-14  
**Untuk:** TEACHER Role  
**Status:** ✅ Ready untuk Testing
