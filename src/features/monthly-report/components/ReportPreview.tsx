import {
  BookOutlined,
  CheckCircleOutlined,
  CopyOutlined,
  DownloadOutlined,
  FilePdfOutlined,
  FunctionOutlined,
  GatewayOutlined,
  ReadOutlined,
} from '@ant-design/icons';
import { QRCode, Space, Tooltip } from 'antd';
import { type FC, type ReactNode, useMemo, useRef } from 'react';

import AppButton from '@/components/AppButton/AppButton';
import AppMessage from '@/components/AppMessage/AppMessage';
import AppTag from '@/components/AppTag/AppTag';

import {
  HOMEWORK_STATUS_META,
  REPORT_STATUS_META,
} from '../constants/mr.const';
import {
  buildVerifiedPaymentSummary,
  formatSessionItemText,
  groupSessionsByHomework,
} from '../helpers/mr.helpers';
import type { HomeworkStatus, MonthlyReport } from '../types/mr.types';
import { exportReportAsPdf, exportReportAsPng } from '../utils/export.utils';
import {
  buildVietQrPayload,
  formatDateTimeVi,
  formatMonthLabel,
  formatVnd,
} from '../utils/qr.utils';
import SessionCal from './SessionCal';

type ReportPreviewProps = {
  report: MonthlyReport;
  showExportActions?: boolean;
  extraActions?: ReactNode;
  title?: ReactNode;
};

const HW_GROUP_ORDER: HomeworkStatus[] = ['COMPLETE', 'INCOMPLETE', 'NOT_DONE'];

const ReportPreview: FC<ReportPreviewProps> = ({
  report,
  showExportActions = true,
  extraActions,
  title = 'Xem trước phiếu gửi phụ huynh',
}) => {
  const qrContainerRef = useRef<HTMLDivElement | null>(null);

  const statusMeta = REPORT_STATUS_META[report.status];
  const monthLabel = formatMonthLabel(report.month);
  const isTutor = report.classType === 'TUTOR';
  const sessions = useMemo(
    () => report.homeworkSessions ?? [],
    [report.homeworkSessions]
  );

  const groupedHomework = useMemo(
    () => groupSessionsByHomework(sessions),
    [sessions]
  );

  const qrPayload = useMemo(
    () =>
      buildVietQrPayload({
        bankBin: report.bankAccount.bankBin,
        accountNumber: report.bankAccount.accountNumber,
        amount: report.tuitionAmount,
        description: report.transferNote,
      }),
    [
      report.bankAccount.bankBin,
      report.bankAccount.accountNumber,
      report.tuitionAmount,
      report.transferNote,
    ]
  );

  const getQrCanvas = (): HTMLCanvasElement | null => {
    return qrContainerRef.current?.querySelector('canvas') ?? null;
  };

  const handleDownloadPng = () => {
    const ok = exportReportAsPng(report, getQrCanvas());
    if (ok) {
      AppMessage.success(
        'Đã tải ảnh PNG phiếu báo cáo. Bạn có thể gửi trực tiếp qua Zalo!'
      );
    } else {
      AppMessage.error('Không thể xuất ảnh phiếu báo cáo. Vui lòng thử lại.');
    }
  };

  const handleExportPdf = () => {
    const ok = exportReportAsPdf(report, getQrCanvas());
    if (!ok) {
      AppMessage.warning(
        'Trình duyệt đang chặn cửa sổ in. Vui lòng cho phép popup để xuất PDF.'
      );
    }
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      AppMessage.success(`Đã sao chép ${label}`);
    } catch {
      AppMessage.warning(`Không thể sao chép tự động ${label}`);
    }
  };

  return (
    <div className="report-card-preview">
      {(title || showExportActions || extraActions) && (
        <div className="report-card-preview__toolbar">
          <div className="flex items-center gap-2">
            {title && (
              <span className="text-base font-semibold text-slate-900">
                {title}
              </span>
            )}
          </div>

          <Space wrap size={8}>
            {showExportActions && (
              <>
                <AppButton
                  icon={<DownloadOutlined />}
                  onClick={handleDownloadPng}
                >
                  Tải ảnh PNG (Zalo)
                </AppButton>
                <AppButton icon={<FilePdfOutlined />} onClick={handleExportPdf}>
                  In / Xuất PDF
                </AppButton>
              </>
            )}
            {extraActions}
          </Space>
        </div>
      )}

      <div className="report-card-preview__sheet">
        <div className="report-card-preview__banner">
          <div className="report-card-preview__banner-top">
            <span className="report-card-preview__brand">
              <ReadOutlined />
              EduAIO
            </span>
            <AppTag color={statusMeta.tagColor} shape="round">
              {statusMeta.label}
            </AppTag>
          </div>

          <h3 className="report-card-preview__heading">
            PHIẾU BÁO CÁO HỌC TẬP &amp; HỌC PHÍ - THÁNG {monthLabel}
          </h3>

          <div className="report-card-preview__banner-meta">
            <div className="report-card-preview__banner-meta-item">
              <span className="report-card-preview__banner-meta-label">
                Học sinh:
              </span>
              <strong>{report.studentName}</strong>
              {!isTutor && report.studentCode && (
                <span className="report-card-preview__banner-pill">
                  {report.studentCode}
                </span>
              )}
            </div>

            <div className="report-card-preview__banner-meta-item">
              <span className="report-card-preview__banner-meta-label">
                Lớp:
              </span>
              <strong>{report.className}</strong>
            </div>

            <div className="report-card-preview__banner-meta-item">
              <span className="report-card-preview__banner-meta-label">
                Phụ huynh:
              </span>
              <strong>{report.parentName || 'Chưa cập nhật'}</strong>
              {report.parentPhone && (
                <span className="report-card-preview__banner-sub">
                  • {report.parentPhone}
                </span>
              )}
            </div>

            <div className="report-card-preview__banner-meta-item">
              <span className="report-card-preview__banner-meta-label">
                Giáo viên:
              </span>
              <strong>{report.teacherName}</strong>
            </div>
          </div>
        </div>

        <div className="report-card-preview__body">
          <div>
            <h4 className="report-card-preview__section-title">
              Nhận xét tháng vừa qua
            </h4>

            <div className="report-card-preview__reviews">
              <div className="report-card-preview__review-item">
                <div className="report-card-preview__review-head">
                  <FunctionOutlined />
                  <span>Phần Đại số</span>
                </div>
                <p className="report-card-preview__review-text">
                  {report.algebraComment.trim() ||
                    'Chưa có nhận xét cho phần Đại số.'}
                </p>
              </div>

              <div className="report-card-preview__review-item report-card-preview__review-item--geo">
                <div className="report-card-preview__review-head">
                  <GatewayOutlined />
                  <span>Phần Hình học</span>
                </div>
                <p className="report-card-preview__review-text">
                  {report.geometryComment.trim() ||
                    'Chưa có nhận xét cho phần Hình học.'}
                </p>
              </div>

              <div className="report-card-preview__review-item report-card-preview__review-item--hw">
                <div className="report-card-preview__review-head">
                  <BookOutlined />
                  <span>Bài tập về nhà theo từng buổi</span>
                </div>

                <div className="report-card-preview__hw-groups">
                  {HW_GROUP_ORDER.map(status => {
                    const meta = HOMEWORK_STATUS_META[status];
                    const items = groupedHomework[status];
                    return (
                      <div
                        key={status}
                        className="report-card-preview__hw-row"
                        style={{
                          backgroundColor: meta.badgeBg,
                          borderColor: meta.badgeBorder,
                        }}
                      >
                        <strong
                          className="report-card-preview__hw-row-label"
                          style={{ color: meta.badgeText }}
                        >
                          {meta.groupLabel} ({items.length} buổi):
                        </strong>
                        <span className="report-card-preview__hw-row-dates">
                          {items.length > 0
                            ? items.map(formatSessionItemText).join(', ')
                            : '—'}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {report.homeworkNote.trim() && (
                  <p className="report-card-preview__review-text report-card-preview__hw-extra">
                    Ghi chú thêm: {report.homeworkNote.trim()}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="report-card-preview__payment-wrap">
            <div className="report-card-preview__payment">
              <div ref={qrContainerRef} className="report-card-preview__qr-box">
                {qrPayload ? (
                  <QRCode
                    type="canvas"
                    value={qrPayload}
                    size={136}
                    bordered={false}
                  />
                ) : (
                  <div className="report-card-preview__qr-empty">
                    Nhập ngân hàng và số tài khoản để tự sinh mã VietQR động
                  </div>
                )}
              </div>

              <div className="report-card-preview__pay-details">
                <div className="report-card-preview__pay-heading">
                  THÔNG TIN CHUYỂN KHOẢN (VietQR)
                </div>

                <div className="report-card-preview__pay-row">
                  <span className="report-card-preview__pay-label">
                    Ngân hàng:
                  </span>
                  <span className="report-card-preview__pay-value">
                    {report.bankAccount.bankShortName || 'Chưa chọn'}
                  </span>
                </div>

                <div className="report-card-preview__pay-row">
                  <span className="report-card-preview__pay-label">STK:</span>
                  <span className="report-card-preview__pay-value">
                    {report.bankAccount.accountNumber || 'Chưa nhập'}
                    {report.bankAccount.accountNumber && (
                      <Tooltip title="Sao chép số tài khoản">
                        <AppButton
                          type="text"
                          size="small"
                          className="report-card-preview__copy-btn"
                          icon={<CopyOutlined />}
                          onClick={() =>
                            handleCopy(
                              report.bankAccount.accountNumber,
                              'số tài khoản'
                            )
                          }
                        />
                      </Tooltip>
                    )}
                  </span>
                </div>

                <div className="report-card-preview__pay-row">
                  <span className="report-card-preview__pay-label">
                    Chủ TK:
                  </span>
                  <span className="report-card-preview__pay-value">
                    {report.bankAccount.accountName || 'Chưa nhập'}
                  </span>
                </div>

                <div className="report-card-preview__pay-row">
                  <span className="report-card-preview__pay-label">
                    Số tiền:
                  </span>
                  <span className="report-card-preview__pay-value">
                    <span className="report-card-preview__pay-amount">
                      {formatVnd(report.tuitionAmount)}
                    </span>
                    <span className="report-card-preview__pay-session">
                      ({report.sessionsCount} buổi)
                    </span>
                  </span>
                </div>

                <div className="report-card-preview__pay-row">
                  <span className="report-card-preview__pay-label">
                    Nội dung:
                  </span>
                  <span className="report-card-preview__pay-value">
                    {report.transferNote || '—'}
                    {report.transferNote && (
                      <Tooltip title="Sao chép nội dung chuyển khoản">
                        <AppButton
                          type="text"
                          size="small"
                          className="report-card-preview__copy-btn"
                          icon={<CopyOutlined />}
                          onClick={() =>
                            handleCopy(
                              report.transferNote,
                              'nội dung chuyển khoản'
                            )
                          }
                        />
                      </Tooltip>
                    )}
                  </span>
                </div>

                {report.status === 'PAID' && (
                  <div className="report-card-preview__paid-badge">
                    <CheckCircleOutlined className="mr-1" />
                    <span>
                      {buildVerifiedPaymentSummary({
                        paymentMethod: report.paymentMethod,
                        transactionRef: report.transactionRef,
                      })}
                      {report.paidAmount !== undefined && report.paidAmount > 0
                        ? ` • ${formatVnd(report.paidAmount)}`
                        : ''}
                      {report.paidAt
                        ? ` • ${formatDateTimeVi(report.paidAt)}`
                        : ''}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="report-card-preview__cal-col">
              <SessionCal month={report.month} sessions={sessions} compact />
            </div>
          </div>
        </div>

        <div className="report-card-preview__footer">
          Cảm ơn Quý phụ huynh đã tin tưởng và đồng hành cùng con!
        </div>
      </div>
    </div>
  );
};

export default ReportPreview;
