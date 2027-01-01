Yêu cầu tuân thủ các việc sau:

- Sử dụng TypeScript.
- Sử dụng các component trên Ant Design.
- Sử dụng đúng kiến trúc Feature-Based Architecture.
- Không tự ý thêm thư viện hoặc thay đổi cấu trúc source mà không thông báo và được xác nhận.
- Code viết rõ ràng, cấu trúc đơn giản, dễ hiểu, trình bày ngăn nắp, tránh code, sắp xếp lộn xộn gây khó chịu cho người bị OCD.
- Các css tùy biến dùng chung cho component, screen được tổ chức tập trung trong `src/styles/` (import qua `src/index.css`) và cấu hình design token của Ant Design tại `src/theme/index.ts`, thay vì tách file `.css` riêng cạnh từng component/screen.
- Chỉ cần sửa code chính xác cho chạy được là được. Tuyệt đối KHÔNG tự ý chạy run build (`npm run build`), run lint (`npm run lint`), hay kiểm tra git (`git status`, `git diff`, `git log`,...) trừ khi người dùng yêu cầu trực tiếp.
