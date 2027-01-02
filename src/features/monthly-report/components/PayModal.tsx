import { CopyOutlined } from '@ant-design/icons';
import { Alert, Button, Input, InputNumber, Modal, Segmented } from 'antd';
import { type FC, useState } from 'react';

import { PAYMENT_METHOD_META } from '../constants/mr.const';
import { createMarkPaidSchema } from '../schemas/mr.schemas';
import type {
  MarkMonthlyReportPaidRequest,
  MonthlyReport,
  PaymentMethod,
} from '../types/mr.types';
import {
  formatDateTimeVi,
  formatMonthLabel,
  formatVnd,
} from '../utils/qr.utils';

export type PayModalMode = 'teacher_verify' | 'parent_claim';

export type PayModalProps = {
  open: boolean;
  report: MonthlyReport | null;
  mode?: PayModalMode;
  title?: string;
  confirmText?: string;
  saving?: boolean;
  rejecting?: boolean;
  onCancel: () => void;
  onConfirm: (payload: MarkMonthlyReportPaidRequest) => Promise<void> | void;
  onReject?: (reason: string) => Promise<void> | void;
};

const PayModal: FC<PayModalProps> = ({
  open,
  report,
  mode = 'teacher_verify',
  title,
  confirmText,
  saving = false,
  rejecting = false,
  onCancel,
  onConfirm,
  onReject,
}) => {
  const isParentClaim = mode === 'parent_claim';
  const isPendingClaim = !isParentClaim && report?.status === 'PENDING_VERIFY';
  const expectedAmount = report?.tuitionAmount ?? 0;

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(() => {
    if (isParentClaim) return 'TRANSFER';
    if (isPendingClaim && report?.claimedMethod) return report.claimedMethod;
    return 'TRANSFER';
  });
  const [paidAmount, setPaidAmount] = useState<number>(() => {
    if (
      isPendingClaim &&
      report?.claimedAmount !== null &&
      report?.claimedAmount !== undefined &&
      report.claimedAmount > 0
    ) {
      return report.claimedAmount;
    }
    return expectedAmount;
  });
  const [transactionRef, setTransactionRef] = useState<string>(() => {
    if (isPendingClaim && report?.claimedTransactionRef) {
      return report.claimedTransactionRef;
    }
    return '';
  });
  const [paymentNote, setPaymentNote] = useState<string>(() => {
    if (isPendingClaim && report?.claimedNote) {
      return report.claimedNote;
    }
    return '';
  });
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [rejectOpen, setRejectOpen] = useState<boolean>(false);
  const [rejectReason, setRejectReason] = useState<string>('');
  const [rejectError, setRejectError] = useState<string>('');

  const busy = saving || rejecting;
  const resolvedTitle =
    title ??
    (isParentClaim
      ? 'Báo đã chuyển khoản'
      : 'Đối chiếu & Xác nhận đã đóng học phí');
  const resolvedConfirmText =
    confirmText ??
    (isParentClaim ? 'Gửi xác nhận chờ duyệt' : 'Xác nhận đã đóng');

  const amountMismatch =
    expectedAmount > 0 && paidAmount > 0 && paidAmount !== expectedAmount;

  const handlePasteTransferNote = () => {
    if (!report?.transferNote) return;
    setTransactionRef(report.transferNote);
    setErrorMsg('');
  };

  const handleSubmit = async () => {
    if (!report || busy) return;

    try {
      const schema = createMarkPaidSchema(expectedAmount);
      await schema.validate(
        {
          paymentMethod,
          paidAmount,
          transactionRef,
          paymentNote,
        },
        { abortEarly: true }
      );
      setErrorMsg('');

      await onConfirm({
        id: report.id,
        paidAmount: Math.round(paidAmount),
        paymentMethod,
        transactionRef: transactionRef.trim() || undefined,
        paymentNote: paymentNote.trim() || undefined,
        paidAt: isParentClaim ? undefined : new Date().toISOString(),
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Vui lòng kiểm tra lại thông tin thanh toán';
      setErrorMsg(message);
    }
  };

  const handleRejectSubmit = async () => {
    if (!onReject || busy) return;
    const trimmed = rejectReason.trim();
    if (!trimmed) {
      setRejectError('Vui lòng nhập lý do từ chối hoặc yêu cầu bổ sung.');
      return;
    }
    setRejectError('');
    await onReject(trimmed);
  };

  return (
    <Modal
      open={open && Boolean(report)}
      title={resolvedTitle}
      okText={resolvedConfirmText}
      cancelText="Hủy"
      confirmLoading={saving}
      okButtonProps={{ disabled: busy }}
      cancelButtonProps={{ disabled: busy }}
      onCancel={busy ? undefined : onCancel}
      onOk={handleSubmit}
      destroyOnHidden
      width={540}
    >
      {report && (
        <div className="pay-modal">
          <div className="pay-modal__summary">
            <div className="pay-modal__summary-head">
              <strong>{report.studentName}</strong>
              <span className="pay-modal__summary-meta">
                {report.className} • Tháng {formatMonthLabel(report.month)}
              </span>
            </div>

            <div className="pay-modal__summary-grid">
              <div>
                <span className="pay-modal__summary-label">
                  Học phí dự kiến:
                </span>
                <strong className="pay-modal__summary-amount">
                  {formatVnd(expectedAmount)}
                </strong>
              </div>
              <div>
                <span className="pay-modal__summary-label">Số buổi:</span>
                <strong>{report.sessionsCount} buổi</strong>
              </div>
              <div>
                <span className="pay-modal__summary-label">
                  Ngân hàng / STK:
                </span>
                <span>
                  {report.bankAccount.bankShortName || '—'} •{' '}
                  {report.bankAccount.accountNumber || '—'}
                </span>
              </div>
              <div>
                <span className="pay-modal__summary-label">Nội dung CK:</span>
                <span className="pay-modal__summary-ref">
                  {report.transferNote || '—'}
                </span>
              </div>
            </div>
          </div>

          {isPendingClaim && (
            <Alert
              type="warning"
              showIcon
              title="Thông tin phụ huynh đã báo chuyển khoản"
              description={
                <div className="mt-1 flex flex-col gap-0.5 text-xs">
                  <div>
                    Số tiền đã báo:{' '}
                    <strong>
                      {report.claimedAmount !== null &&
                      report.claimedAmount !== undefined
                        ? formatVnd(report.claimedAmount)
                        : '—'}
                    </strong>
                    {report.claimedMethod
                      ? ` (${PAYMENT_METHOD_META[report.claimedMethod].shortLabel})`
                      : ''}
                  </div>
                  {report.claimedTransactionRef && (
                    <div>
                      Mã GD: <strong>{report.claimedTransactionRef}</strong>
                    </div>
                  )}
                  {report.claimedNote && (
                    <div>Ghi chú PH: {report.claimedNote}</div>
                  )}
                  {report.claimedAt && (
                    <div>
                      Thời gian báo: {formatDateTimeVi(report.claimedAt)}
                    </div>
                  )}
                </div>
              }
            />
          )}

          <div className="pay-modal__field">
            <label className="pay-modal__label">Phương thức thanh toán</label>
            <Segmented<PaymentMethod>
              block
              value={paymentMethod}
              onChange={value => {
                setPaymentMethod(value);
                setErrorMsg('');
              }}
              options={[
                {
                  value: 'TRANSFER',
                  label: PAYMENT_METHOD_META.TRANSFER.label,
                },
                {
                  value: 'CASH',
                  label: PAYMENT_METHOD_META.CASH.label,
                },
              ]}
            />
          </div>

          <div className="pay-modal__field">
            <label className="pay-modal__label">
              {isParentClaim
                ? 'Số tiền đã thanh toán (VNĐ)'
                : 'Số tiền thực nhận (VNĐ)'}
            </label>
            <InputNumber
              className="w-full"
              min={0}
              step={10000}
              value={paidAmount}
              onChange={value => {
                setPaidAmount(Math.max(0, Math.round(value ?? 0)));
                setErrorMsg('');
              }}
              formatter={value =>
                `${value ?? ''}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
              }
              parser={value => Number((value ?? '').replace(/\./g, ''))}
            />
          </div>

          {amountMismatch && (
            <Alert
              type="warning"
              showIcon
              title={`Số tiền (${formatVnd(paidAmount)}) khác học phí dự kiến (${formatVnd(expectedAmount)}). Vui lòng nhập ghi chú lý do chênh lệch.`}
            />
          )}

          <div className="pay-modal__field">
            <div className="pay-modal__label-row">
              <label className="pay-modal__label">
                Mã giao dịch {paymentMethod === 'TRANSFER' ? '*' : '(tuỳ chọn)'}
              </label>
              {!isParentClaim && report.transferNote && (
                <Button
                  type="link"
                  size="small"
                  icon={<CopyOutlined />}
                  onClick={handlePasteTransferNote}
                >
                  Dán nội dung CK
                </Button>
              )}
            </div>
            <Input
              value={transactionRef}
              onChange={event => {
                setTransactionRef(event.target.value.slice(0, 100));
                setErrorMsg('');
              }}
              placeholder={
                isParentClaim
                  ? 'Nhập mã giao dịch trên biên lai ngân hàng (VD: FT27002...)'
                  : 'VD: FT27002123456 hoặc xác nhận mã CK'
              }
              maxLength={100}
            />
          </div>

          <div className="pay-modal__field">
            <label className="pay-modal__label">
              Ghi chú thanh toán {amountMismatch ? '*' : '(tuỳ chọn)'}
            </label>
            <Input.TextArea
              value={paymentNote}
              onChange={event => {
                setPaymentNote(event.target.value);
                setErrorMsg('');
              }}
              placeholder={
                amountMismatch
                  ? 'Bắt buộc nhập lý do chênh lệch số tiền...'
                  : 'Ghi chú đối soát (không bắt buộc)...'
              }
              autoSize={{ minRows: 2, maxRows: 4 }}
              maxLength={500}
            />
          </div>

          {errorMsg && <Alert type="error" showIcon title={errorMsg} />}

          {!isParentClaim && isPendingClaim && onReject && (
            <div className="pay-modal__reject">
              <Button
                type="link"
                danger
                size="small"
                className="px-0"
                disabled={busy}
                onClick={() => {
                  setRejectOpen(prev => !prev);
                  setRejectError('');
                }}
              >
                {rejectOpen ? 'Ẩn phần từ chối' : 'Từ chối / Yêu cầu bổ sung'}
              </Button>

              {rejectOpen && (
                <div className="pay-modal__reject-box">
                  <Input.TextArea
                    value={rejectReason}
                    onChange={event => {
                      setRejectReason(event.target.value);
                      setRejectError('');
                    }}
                    placeholder="Nhập lý do từ chối (VD: Chưa thấy biến động số dư, sai mã giao dịch...)"
                    autoSize={{ minRows: 2, maxRows: 3 }}
                    maxLength={500}
                  />
                  {rejectError && (
                    <div className="text-xs font-medium text-red-600">
                      {rejectError}
                    </div>
                  )}
                  <div className="flex justify-end">
                    <Button
                      danger
                      loading={rejecting}
                      disabled={saving}
                      onClick={handleRejectSubmit}
                    >
                      Xác nhận từ chối
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </Modal>
  );
};

export default PayModal;
