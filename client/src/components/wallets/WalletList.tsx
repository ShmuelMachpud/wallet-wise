import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { Wallet } from '../../types/wallet.types';
import { WalletCard } from './WalletCard';

interface WalletListProps {
  wallets: Wallet[];
  onWalletPress: (wallet: Wallet) => void;
  onWalletEdit: (wallet: Wallet) => void;
  onWalletDelete: (wallet: Wallet) => void;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export const WalletList: React.FC<WalletListProps> = ({
  wallets,
  onWalletPress,
  onWalletEdit,
  onWalletDelete,
  refreshing = false,
  onRefresh,
}) => {
  if (wallets.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text variant="titleMedium" style={styles.emptyText}>
          אין ארנקים עדיין
        </Text>
        <Text variant="bodyMedium" style={styles.emptySubtext}>
          לחץ על + כדי להוסיף ארנק ראשון
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={wallets}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <WalletCard
          wallet={item}
          onPress={() => onWalletPress(item)}
          onEdit={() => onWalletEdit(item)}
          onDelete={() => onWalletDelete(item)}
        />
      )}
      contentContainerStyle={styles.listContent}
      refreshing={refreshing}
      onRefresh={onRefresh}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingVertical: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    textAlign: 'center',
    color: '#666',
  },
});