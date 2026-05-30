import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { FAB, Snackbar } from 'react-native-paper';
import { WalletList } from '../../components/wallets/WalletList';
import { WalletFormModal } from '../../components/wallets/WalletFormModal';
import { DeleteConfirmDialog } from '../../components/wallets/DeleteConfirmDialog';
import { useWalletsStore } from '../../store/walletsStore';
import { Wallet } from '../../types/wallet.types';
import { COLORS } from '../../constants/colors';

export const WalletsScreen: React.FC = () => {
  const {
    wallets,
    isLoading,
    error,
    fetchWallets,
    createWallet,
    updateWallet,
    deleteWallet,
    clearError,
  } = useWalletsStore();

  const [formModalVisible, setFormModalVisible] = useState(false);
  const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState<Wallet | null>(null);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  useEffect(() => {
    fetchWallets();
  }, []);

  useEffect(() => {
    if (error) {
      setSnackbarMessage(error);
      setSnackbarVisible(true);
      clearError();
    }
  }, [error]);

  const handleAddWallet = () => {
    setSelectedWallet(null);
    setFormModalVisible(true);
  };

  const handleEditWallet = (wallet: Wallet) => {
    setSelectedWallet(wallet);
    setFormModalVisible(true);
  };

  const handleDeleteWallet = (wallet: Wallet) => {
    setSelectedWallet(wallet);
    setDeleteDialogVisible(true);
  };

  const handleFormSubmit = async (data: any) => {
    try {
      if (selectedWallet) {
        await updateWallet(selectedWallet.id, data);
        setSnackbarMessage('הארנק עודכן בהצלחה');
      } else {
        await createWallet(data);
        setSnackbarMessage('הארנק נוצר בהצלחה');
      }
      setFormModalVisible(false);
      setSnackbarVisible(true);
    } catch (error) {
      // השגיאה תטופל ב-useEffect
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedWallet) return;

    try {
      await deleteWallet(selectedWallet.id);
      setDeleteDialogVisible(false);
      setSnackbarMessage('הארנק נמחק בהצלחה');
      setSnackbarVisible(true);
    } catch (error) {
      // השגיאה תטופל ב-useEffect
    }
  };

  const handleWalletPress = (wallet: Wallet) => {
    // כאן תוכל לנווט למסך פרטי הארנק
    console.log('Wallet pressed:', wallet);
  };

  return (
    <View style={styles.container}>
      <WalletList
        wallets={wallets}
        onWalletPress={handleWalletPress}
        onWalletEdit={handleEditWallet}
        onWalletDelete={handleDeleteWallet}
        refreshing={isLoading}
        onRefresh={fetchWallets}
      />

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={handleAddWallet}
        label="ארנק חדש"
      />

      <WalletFormModal
        visible={formModalVisible}
        onDismiss={() => setFormModalVisible(false)}
        onSubmit={handleFormSubmit}
        wallet={selectedWallet || undefined}
        isLoading={isLoading}
      />

      <DeleteConfirmDialog
        visible={deleteDialogVisible}
        wallet={selectedWallet}
        onConfirm={handleConfirmDelete}
        onDismiss={() => setDeleteDialogVisible(false)}
        isLoading={isLoading}
      />

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        action={{
          label: 'סגור',
          onPress: () => setSnackbarVisible(false),
        }}
      >
        {snackbarMessage}
      </Snackbar>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    left: 0,
    bottom: 0,
    backgroundColor: COLORS.primary,
  },
});