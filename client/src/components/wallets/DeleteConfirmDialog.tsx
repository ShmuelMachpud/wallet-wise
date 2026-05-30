import React from 'react';
import { Portal, Dialog, Button, Text } from 'react-native-paper';
import { Wallet } from '../../types/wallet.types';

interface DeleteConfirmDialogProps {
  visible: boolean;
  wallet: Wallet | null;
  onConfirm: () => void;
  onDismiss: () => void;
  isLoading?: boolean;
}

export const DeleteConfirmDialog: React.FC<DeleteConfirmDialogProps> = ({
  visible,
  wallet,
  onConfirm,
  onDismiss,
  isLoading = false,
}) => {
  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onDismiss}>
        <Dialog.Title>מחיקת ארנק</Dialog.Title>
        <Dialog.Content>
          <Text variant="bodyMedium">
            האם אתה בטוח שברצונך למחוק את הארנק "{wallet?.name}"?
          </Text>
          <Text variant="bodySmall" style={{ marginTop: 8, color: '#666' }}>
            פעולה זו לא ניתנת לביטול
          </Text>
        </Dialog.Content>
        <Dialog.Actions>
          <Button onPress={onDismiss} disabled={isLoading}>
            ביטול
          </Button>
          <Button
            onPress={onConfirm}
            loading={isLoading}
            disabled={isLoading}
            textColor="#b00020"
          >
            מחק
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
};