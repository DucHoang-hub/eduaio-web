import './ReportCardPreview.css';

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
import { cn } from '@/utils/cn';

import {
  HOMEWORK_STATUS_META,
  REPORT_STATUS_META,
} from '../../constants/monthlyReport.constants';
import type { MonthlyReport } from '../../types/monthlyReport.types';
import {
  exportReportAsPdf,
  exportReportAsPng,
} from '../../utils/exportReport.utils';
import {
  buildVietQrPayload,
  formatDateTimeVi,
  formatMonthLabel,
  formatVnd,
} from '../../utils/vietQr.utils';

type ReportCardPreviewProps = {
  report: MonthlyReport;
  showExportActions?: boolean;
  extraActions?: ReactNode;
  title?: ReactNode;
};

const ReportCardPreview: FC<ReportCardPreviewProps> = ({
  report,
  showExportActions = true,
  extraActions,
  title = 'Xem trước phiếu gửi phụ huynh',
}) => {
  const qrContainerRef = useRef<HTMLDivElement | null>(null);

  const homeworkMeta = HOMEWORK_STATUS_META[report.homeworkStatus];
  const statusMeta = REPORT_STATUS_META[report.status];
  const monthLabel = formatMonthLabel(report.month);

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

  const homeworkItemClass = cn(
    'report-card-preview__review-item',
    report.homeworkStatus === 'COMPLETE' &&
      'report-card-preview__review-item--hw',
    report.homeworkStatus === 'INCOMPLETE' &&
      'report-card-preview__review-item--hw-incomplete',
    report.homeworkStatus === 'NOT_DONE' &&
      'report-card-preview__review-item--hw-not-done'
  );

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
        </div>

        <div className="report-card-preview__body">
          <div className="report-card-preview__info-grid">
            <div className="report-card-preview__info-item">
              <span className="report-card-preview__info-label">Học sinh:</span>
              <strong>{report.studentName}</strong>
              <span className="report-card-preview__info-sub">
                Mã HS: {report.studentCode}
              </span>
            </div>

            <div className="report-card-preview__info-item">
              <span className="report-card-preview__info-label">Lớp:</span>
              <strong>{report.className}</strong>
            </div>

            <div className="report-card-preview__info-item">
              <span className="report-card-preview__info-label">
                Phụ huynh:
              </span>
              <strong>{report.parentName || 'Chưa cập nhật'}</strong>
              {report.parentPhone && (
                <span className="report-card-preview__info-sub">
                  SĐT: {report.parentPhone}
                </span>
              )}
            </div>

            <div className="report-card-preview__info-item">
              <span className="report-card-preview__info-label">
                Giáo viên:
              </span>
              <strong>{report.teacherName}</strong>
            </div>
          </div>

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

              <div className={homeworkItemClass}>
                <div className="report-card-preview__review-head">
                  <BookOutlined />
                  <span>Bài tập về nhà</span>
                  <AppTag color={homeworkMeta.tagColor} size="small">
                    {homeworkMeta.badgeLabel}
                  </AppTag>
                </div>
                <p className="report-card-preview__review-text">
                  {report.homeworkNote.trim() || homeworkMeta.defaultNote}
                </p>
              </div>
            </div>
          </div>

          <div className="report-card-preview__payment">
            <div ref={qrContainerRef} className="report-card-preview__qr-box">
              {qrPayload ? (
                <QRCode
                  type="canvas"
                  value={qrPayload}
                  size={152}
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
                <span className="report-card-preview__pay-label">Chủ TK:</span>
                <span className="report-card-preview__pay-value">
                  {report.bankAccount.accountName || 'Chưa nhập'}
                </span>
              </div>

              <div className="report-card-preview__pay-row">
                <span className="report-card-preview__pay-label">Số tiền:</span>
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
                <div className="report-card-preview__paid-note">
                  <CheckCircleOutlined className="mr-1" />
                  Đã thanh toán
                  {report.paidAt
                    ? ` lúc ${formatDateTimeVi(report.paidAt)}`
                    : ''}
                </div>
              )}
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

export default ReportCardPreview;
