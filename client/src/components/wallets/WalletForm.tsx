// client/src/components/wallets/WalletForm.tsx

import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { TextInput, Button, SegmentedButtons, Text } from 'react-native-paper';
import { WalletType } from '../../types/wallet.types';
import { COLORS } from '../../constants/colors';

interface WalletFormProps {
  initialValues?: {
    name: string;
    type: WalletType;
    currentBalance: number;
    currency: string;
    color?: string;
  };
  onSubmit: (data: any) => void;
  onCancel: () => void;
  isLoading?: boolean;
  submitLabel?: string;
}

export const WalletForm: React.FC<WalletFormProps> = ({
  initialValues,
  onSubmit,
  onCancel,
  isLoading = false,
  submitLabel = 'שמור',
}) => {
  const [name, setName] = useState(initialValues?.name || '');
  const [type, setType] = useState<WalletType>(
    initialValues?.type || WalletType.BANK
  );
  const [balance, setBalance] = useState(
    initialValues?.currentBalance?.toString() || '0'
  );
  const [selectedColor, setSelectedColor] = useState(
    initialValues?.color || COLORS.walletColors[0]
  );

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) {
      newErrors.name = 'שם הארנק הוא שדה חובה';
    }

    if (isNaN(Number(balance))) {
      newErrors.balance = 'יתרה חייבת להיות מספר';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    onSubmit({
      name: name.trim(),
      type,
      currentBalance: Number(balance),
      currency: 'ILS',
      color: selectedColor,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <TextInput
          label="שם הארנק *"
          value={name}
          onChangeText={setName}
          mode="outlined"
          style={styles.input}
          error={!!errors.name}
          disabled={isLoading}
        />
        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

        <Text variant="labelLarge" style={styles.label}>
          סוג הארנק *
        </Text>
        <SegmentedButtons
          value={type}
          onValueChange={(value) => setType(value as WalletType)}
          buttons={[
            {
              value: WalletType.BANK,
              label: 'חשבון בנק',
              icon: 'bank',
              disabled: isLoading,
            },
            {
              value: WalletType.CASH,
              label: 'מזומן',
              icon: 'cash',
              disabled: isLoading,
            },
          ]}
          style={styles.segmentedButtons}
        />

        <TextInput
          label="יתרה התחלתית"
          value={balance}
          onChangeText={setBalance}
          mode="outlined"
          keyboardType="numeric"
          style={styles.input}
          error={!!errors.balance}
          disabled={isLoading}
          right={<TextInput.Affix text="₪" />}
        />
        {errors.balance && (
          <Text style={styles.errorText}>{errors.balance}</Text>
        )}

        <Text variant="labelLarge" style={styles.label}>
          בחר צבע
        </Text>
        <View style={styles.colorPicker}>
          {COLORS.walletColors.map((color) => (
            <TouchableOpacity
              key={color}
              onPress={() => setSelectedColor(color)}
              disabled={isLoading}
            >
              <View
                style={[
                  styles.colorOption,
                  { backgroundColor: color },
                  selectedColor === color && styles.colorOptionSelected,
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.actions}>
          <Button
            mode="outlined"
            onPress={onCancel}
            style={styles.button}
            disabled={isLoading}
          >
            ביטול
          </Button>
          <Button
            mode="contained"
            onPress={handleSubmit}
            style={styles.button}
            loading={isLoading}
            disabled={isLoading}
          >
            {submitLabel}
          </Button>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  form: {
    padding: 16,
  },
  input: {
    marginBottom: 8,
  },
  label: {
    marginTop: 16,
    marginBottom: 8,
    fontWeight: 'bold',
  },
  segmentedButtons: {
    marginBottom: 16,
  },
  colorPicker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorOptionSelected: {
    borderColor: '#000',
    borderWidth: 3,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 24,
  },
  button: {
    flex: 1,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 12,
    marginBottom: 8,
    marginRight: 12,
  },
});