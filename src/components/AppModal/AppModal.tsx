import { Modal, type ModalProps } from 'antd';
import { type FC } from 'react';

type AppModalProps = ModalProps & {};

const AppModal: FC<AppModalProps> = ({ ...appModalProps }) => {
  return <Modal {...appModalProps} />;
};

export default AppModal;
