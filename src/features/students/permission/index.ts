// Layer 1: Nền tảng, không phụ thuộc gì (schema, type, constant)
export * from './constants';

// Layer 2: Phụ thuộc layer 1
// (empty for now)

// Layer 3: Phụ thuộc layer 1 + 2
export * from './routes/permission.routes';
