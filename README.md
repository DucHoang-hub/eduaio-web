# EduAoi Management - Inside FE

Dự án quản lý EduAoi được xây dựng với React + TypeScript + Vite, sử dụng Ant Design cho UI components và TanStack Query để quản lý state server.

## 📋 Yêu cầu hệ thống

- Node.js >= 22.22.0
- Yarn hoặc npm

## 🚀 Cài đặt và chạy dự án

### 1. Cài đặt dependencies

```bash
yarn install
# hoặc
npm install
```

### 2. Chạy development server

```bash
yarn dev
# hoặc
npm run dev
```

Mở trình duyệt và truy cập `http://localhost:5173`

### 3. Build cho production

```bash
yarn build
# hoặc
npm run build
```

### 4. Preview build

```bash
yarn preview
# hoặc
npm run preview
```

### 5. Lint code

```bash
yarn lint
# hoặc
npm run lint
```

### 6. Format code với Prettier

```bash
yarn format
# hoặc
npm run format
```

## 📁 Cấu trúc thư mục

```
src/
├── api/                    # Cấu hình API
│   └── base-api.ts        # Instance axios với configs, interceptors
├── assets/                # Hình ảnh, fonts, và static assets
├── components/            # Common components dùng chung
│   └── Form/
│       └── FormAction/
├── constants/             # Constants và configs
├── features/              # Các tính năng của dự án
│   ├── auth/              # Feature: Authentication
│   │   ├── screens/       # Màn hình login, register, forgot password
│   │   ├── api/           # Endpoints liên quan đến auth
│   │   ├── services/      # React Query hooks để gọi API
│   │   ├── stores/        # State management (Zustand)
│   │   ├── schemas/       # Validation schemas (Yup)
│   │   └── routes/        # Routes của feature auth
│   └── home/              # Feature: Home
│       ├── screens/
│       ├── api/
│       ├── services/
│       └── ...
├── helpers/               # Helper functions - business logic
├── hooks/                 # Custom hooks tiện ích
├── layouts/               # Layout components
│   ├── AdminLayout.tsx    # Layout cho admin
│   └── AuthLayout.tsx     # Layout cho auth pages
│   ├── TeacherLayout.tsx  # Layout cho teacher
│   └── StudentLayout.tsx  # Layout cho student
├── routes/                # Cấu hình routes chính
│   └── RoutesApp.tsx
├── schemas/               # Common schemas và Yup utilities
├── theme/                 # Ant Design theme configuration
│   └── index.ts
├── types/                 # TypeScript types và interfaces chung
└── utils/                 # Utility functions không liên quan business
    ├── cn.ts              # Class name merger (clsx + tailwind-merge)
    └── index.ts
```

## 📝 Giải thích chi tiết các thư mục

### `api/`

- Chứa instance axios được cấu hình sẵn
- Định nghĩa base URL, headers mặc định
- Cấu hình interceptors cho request và response
- Xử lý token refresh, error handling tập trung

### `components/`

- Chứa các component dùng chung cho toàn bộ dự án
- Ví dụ: Button, Input, Form, Modal, Table, ...
- Có thể tổ chức theo thư mục con theo chức năng

### `features/`

- Cấu trúc theo tính năng (feature-based)
- Mỗi feature là một module độc lập
- **`screens/`**: Các màn hình UI của feature
- **`api/`**: Định nghĩa endpoints, request/response types
- **`services/`**: React Query hooks (useQuery, useMutation) để gọi API
- **`stores/`**: Zustand stores để quản lý state cục bộ của feature
- **`schemas/`**: Validation rules bằng Yup
- **`routes/`**: Định nghĩa routes riêng của feature

### `helpers/`

- Chứa các hàm xử lý logic nghiệp vụ (business logic)
- Ví dụ: convertPaymentPayload, buildPermissionTree, ...
- Không phụ thuộc vào UI

### `hooks/`

- Custom React hooks dùng chung
- Ví dụ: useDebounce, useLocalStorage, useMediaQuery, ...

### `layouts/`

- Các layout wrapper cho pages
- Quản lý header, sidebar, footer
- Xác định cấu trúc chung của ứng dụng

### `routes/`

- Cấu hình routing chính của ứng dụng
- Kết hợp các feature routes
- Protected routes, redirect logic

### `schemas/`

- Validation schemas dùng chung
- Utility functions cho Yup
- Reusable validation rules

### `theme/`

- Cấu hình theme của Ant Design
- Custom colors, fonts, breakpoints
- Dark mode support (nếu có)

### `types/`

- TypeScript interfaces và types dùng chung
- API response types
- Common props types

### `utils/`

- Utility functions không liên quan đến business
- Ví dụ: cn() để merge class names, format helpers, ...

## 🛠️ Tech Stack

- **React 19** - UI Library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Ant Design 6** - UI Component Library
- **Tailwind CSS 4** - Utility-first CSS
- **TanStack Query v5** - Server state management
- **Zustand** - Client state management
- **React Router v8** - Routing
- **Axios** - HTTP client
- **Yup** - Schema validation
- **Prettier + ESLint** - Code quality
