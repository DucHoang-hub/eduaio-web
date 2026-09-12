const AuthFooter = () => {
  return (
    <footer className="mt-4 flex flex-wrap items-center justify-center gap-6 text-bold text-gray-500">
      <a href="#terms" className="hover:underline">
        Điều khoản dịch vụ
      </a>
      <a href="#privacy" className="hover:underline">
        Chính sách bảo mật
      </a>
      <a href="#help" className="hover:underline">
        Trung tâm dịch vụ
      </a>
      <span>@2026 EduAio AI Team</span>
    </footer>
  );
};

export default AuthFooter;
