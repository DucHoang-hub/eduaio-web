import {
  CloudSyncOutlined,
  EllipsisOutlined,
  HddOutlined,
  ReadOutlined,
  ToolOutlined,
  UserAddOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import { Select } from 'antd';

import AppPage from '@/components/AppPage/AppPage';

const HomeScreen = () => {
  return (
    <AppPage titlePage="" hiddenBackPage>
      <div className="p-0 bg-transparent">
        <div className="flex flex-col gap-6">
          {/* Header Title Section */}
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Tổng quan hệ thống
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Giám sát sức khỏe nền tảng và hoạt động của người dùng.
            </p>
          </div>

          {/* Top 3 Stat Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* Card 1: Tổng Học Viên */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-800">
                  Tổng Học Viên
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                  <ReadOutlined className="text-base" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center gap-2.5">
                  <span className="text-3xl font-extrabold text-slate-900">
                    12,480
                  </span>
                  <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600">
                    ↑ +5.2%
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Đăng ký mới trong tuần này
                </p>
              </div>
            </div>

            {/* Card 2: Giáo Viên Trực Tuyến */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-800">
                  Giáo Viên Trực Tuyến
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-900">
                  <VideoCameraOutlined className="text-base" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center gap-2.5">
                  <span className="text-3xl font-extrabold text-slate-900">
                    142
                  </span>
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-500">
                    Ổn định
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Đang có mặt trên nền tảng
                </p>
              </div>
            </div>

            {/* Card 3: Sức Khỏe Hệ Thống */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-800">
                  Sức Khỏe Hệ Thống
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <HddOutlined className="text-base" />
                </div>
              </div>
              <div className="mt-4">
                <div className="flex items-center gap-2.5">
                  <span className="text-3xl font-extrabold text-slate-900">
                    99.9%
                  </span>
                  <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600">
                    Bình thường
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Uptime máy chủ 30 ngày qua
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Section: Chart + Activity */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {/* Chart Section (2 columns) */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-2">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">
                  Hiệu suất Máy chủ
                </h2>
                <Select
                  defaultValue="week"
                  size="small"
                  className="w-28 text-xs"
                  options={[{ value: 'week', label: 'Tuần này' }]}
                />
              </div>

              {/* Mock Chart Area */}
              <div className="mt-6 rounded-xl border border-slate-100 p-4">
                <div className="relative flex h-52 items-end justify-between gap-4 px-2 pb-2">
                  {/* Y-axis Guides */}
                  <div className="absolute inset-x-0 top-0 flex items-center">
                    <span className="text-[10px] text-slate-400">100%</span>
                    <div className="ml-2 w-full border-t border-dashed border-slate-200" />
                  </div>
                  <div className="absolute inset-x-0 top-1/2 flex items-center">
                    <span className="text-[10px] text-slate-400">50%</span>
                    <div className="ml-4 w-full border-t border-dashed border-slate-200" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-center">
                    <span className="text-[10px] text-slate-400">0%</span>
                    <div className="ml-6 w-full border-t border-slate-200" />
                  </div>

                  {/* Bars */}
                  <div className="z-10 ml-8 flex w-full items-end justify-around">
                    <div className="h-20 w-12 rounded-t bg-blue-100" />
                    <div className="h-32 w-12 rounded-t bg-blue-100" />
                    <div className="h-44 w-12 rounded-t bg-[#0f2848]" />
                    <div className="h-24 w-12 rounded-t bg-blue-100" />
                    <div className="h-28 w-12 rounded-t bg-blue-100" />
                    <div className="h-20 w-12 rounded-t bg-blue-100" />
                    <div className="h-40 w-12 rounded-t bg-blue-100" />
                  </div>
                </div>
              </div>
            </div>

            {/* Activities List Section (1 column) */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900">
                    Hoạt động Gần đây
                  </h2>
                  <button
                    type="button"
                    className="rounded p-1 text-slate-400 hover:bg-slate-50 hover:text-slate-600"
                  >
                    <EllipsisOutlined className="text-lg" />
                  </button>
                </div>

                {/* Activity Timeline List */}
                <div className="mt-5 flex flex-col gap-4">
                  {/* Item 1 */}
                  <div className="relative flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <UserAddOutlined className="text-sm" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-700">
                        Quản trị viên đã thêm{' '}
                        <span className="font-semibold text-slate-900">
                          Giáo viên mới
                        </span>{' '}
                        (Nguyễn Văn A).
                      </p>
                      <span className="text-[11px] text-slate-400">
                        10 phút trước
                      </span>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="relative flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <ToolOutlined className="text-sm" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-700">
                        Cấu hình hệ thống đã được cập nhật thành công.
                      </p>
                      <span className="text-[11px] text-slate-400">
                        1 giờ trước
                      </span>
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className="relative flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <CloudSyncOutlined className="text-sm" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-700">
                        Sao lưu cơ sở dữ liệu hoàn tất.
                      </p>
                      <span className="text-[11px] text-slate-400">
                        Hôm qua, 23:00
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Button */}
              <button
                type="button"
                className="mt-6 w-full rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Xem tất cả hoạt động
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppPage>
  );
};

export default HomeScreen;
