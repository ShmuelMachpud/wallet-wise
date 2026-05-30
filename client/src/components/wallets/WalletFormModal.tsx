import React from 'react';
import { StyleSheet } from 'react-native';
import { Modal, Portal, Appbar } from 'react-native-paper';
import { WalletForm } from './WalletForm';
import { Wallet } from '../../types/wallet.types';

interface WalletFormModalProps {
  visible: boolean;
  onDismiss: () => void;
  onSubmit: (data: any) => void;
  wallet?: Wallet;
  isLoading?: boolean;
}

export const WalletFormModal: React.FC<WalletFormModalProps> = ({
  visible,
  onDismiss,
  onSubmit,
  wallet,
  isLoading = false,
}) => {
  const isEdit = !!wallet;

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={styles.modal}
      >
        <Appbar.Header>
          <Appbar.Content title={isEdit ? 'עריכת ארנק' : 'ארנק חדש'} />
          <Appbar.Action icon="close" onPress={onDismiss} />
        </Appbar.Header>

        <WalletForm
          initialValues={
            wallet
              ? {
                  name: wallet.name,
                  type: wallet.type,
                  currentBalance: wallet.currentBalance,
                  currency: wallet.currency,
                  color: wallet.color,
                }
              : undefined
          }
          onSubmit={onSubmit}
          onCancel={onDismiss}
          isLoading={isLoading}
          submitLabel={isEdit ? 'עדכן' : 'צור ארנק'}
        />
      </Modal>
    </Portal>
  );
};

const styles = StyleSheet.create({
  modal: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 8,
    maxHeight: '90%',
  },
});