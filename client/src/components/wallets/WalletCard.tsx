import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { Card, Text, IconButton, Chip } from 'react-native-paper';
import { Wallet, WalletType } from '../../types/wallet.types';
import { formatCurrency } from '../../utils/formatters';
import { COLORS } from '../../constants/colors';

interface WalletCardProps {
  wallet: Wallet;
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export const WalletCard: React.FC<WalletCardProps> = ({
  wallet,
  onPress,
  onEdit,
  onDelete,
}) => {
  const getWalletIcon = () => {
    if (wallet.icon) return wallet.icon;
    return wallet.type === WalletType.BANK ? 'bank' : 'cash';
  };

  const getWalletTypeLabel = () => {
    return wallet.type === WalletType.BANK ? 'בנק' : 'מזומן';
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={[styles.card, { borderRightColor: wallet.color || COLORS.primary }]}>
        <Card.Content>
          <View style={styles.header}>
            <View style={styles.headerRight}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: wallet.color || COLORS.primary },
                ]}
              >
                <IconButton
                  icon={getWalletIcon()}
                  iconColor="#fff"
                  size={24}
                />
              </View>
              <View style={styles.headerInfo}>
                <Text variant="titleMedium" style={styles.walletName}>
                  {wallet.name}
                </Text>
                <Chip mode="outlined" compact style={styles.chip}>
                  {getWalletTypeLabel()}
                </Chip>
              </View>
            </View>
            <View style={styles.actions}>
              <IconButton
                icon="pencil"
                size={20}
                onPress={onEdit}
                iconColor={COLORS.primary}
              />
              <IconButton
                icon="delete"
                size={20}
                onPress={onDelete}
                iconColor={COLORS.error}
              />
            </View>
          </View>

          <View style={styles.balanceContainer}>
            <Text variant="bodySmall" style={styles.balanceLabel}>
              יתרה נוכחית
            </Text>
            <Text
              variant="headlineMedium"
              style={[
                styles.balance,
                { color: wallet.currentBalance >= 0 ? COLORS.primary : COLORS.error },
              ]}
            >
              {formatCurrency(wallet.currentBalance, wallet.currency)}
            </Text>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRightWidth: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    borderRadius: 12,
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: {
    marginRight: 12,
    flex: 1,
  },
  walletName: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  chip: {
    alignSelf: 'flex-start',
    height: 24,
  },
  actions: {
    flexDirection: 'row',
  },
  balanceContainer: {
    alignItems: 'flex-end',
  },
  balanceLabel: {
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  balance: {
    fontWeight: 'bold',
  },
});