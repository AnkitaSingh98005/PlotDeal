import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Switch,
} from 'react-native';
import colors from '../constants/colors';
import Input from './Input';
import Button from './Button';
import { PROPERTY_TYPES, FACING_OPTIONS } from '../constants/appConfig';

const EMPTY_FILTERS = {
  minPrice: '',
  maxPrice: '',
  minSize: '',
  maxSize: '',
  facing: '',
  roadWidth: '',
  propertyType: '',
  isVerified: false,
};

export default function FilterModal({ visible, onClose, onApply, initialFilters = {} }) {
  const [filters, setFilters] = useState({ ...EMPTY_FILTERS, ...initialFilters });

  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  const handleApply = () => {
    const cleaned = {};
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== '' && v !== false) cleaned[k] = v;
    });
    if (filters.isVerified) cleaned.isVerified = 'true';
    onApply(cleaned);
    onClose();
  };

  const handleReset = () => {
    setFilters(EMPTY_FILTERS);
    onApply({});
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.title}>Filter Plots</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <Input label="Min Price (₹)" value={filters.minPrice} onChangeText={(v) => update('minPrice', v)} keyboardType="numeric" />
            <Input label="Max Price (₹)" value={filters.maxPrice} onChangeText={(v) => update('maxPrice', v)} keyboardType="numeric" />
            <Input label="Min Size" value={filters.minSize} onChangeText={(v) => update('minSize', v)} keyboardType="numeric" />
            <Input label="Max Size" value={filters.maxSize} onChangeText={(v) => update('maxSize', v)} keyboardType="numeric" />
            <Input label="Min Road Width (ft)" value={filters.roadWidth} onChangeText={(v) => update('roadWidth', v)} keyboardType="numeric" />

            <Text style={styles.sectionLabel}>Property Type</Text>
            <View style={styles.chipRow}>
              {PROPERTY_TYPES.map((type) => (
                <TouchableOpacity
                  key={type.value}
                  style={[styles.chip, filters.propertyType === type.value && styles.chipActive]}
                  onPress={() => update('propertyType', filters.propertyType === type.value ? '' : type.value)}
                >
                  <Text style={[styles.chipText, filters.propertyType === type.value && styles.chipTextActive]}>
                    {type.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.sectionLabel}>Facing</Text>
            <View style={styles.chipRow}>
              {FACING_OPTIONS.map((f) => (
                <TouchableOpacity
                  key={f.value}
                  style={[styles.chip, filters.facing === f.value && styles.chipActive]}
                  onPress={() => update('facing', filters.facing === f.value ? '' : f.value)}
                >
                  <Text style={[styles.chipText, filters.facing === f.value && styles.chipTextActive]}>
                    {f.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Verified plots only</Text>
              <Switch
                value={filters.isVerified}
                onValueChange={(v) => update('isVerified', v)}
                trackColor={{ true: colors.accent }}
                thumbColor={colors.white}
              />
            </View>
          </ScrollView>

          <View style={styles.actions}>
            <Button title="Reset" variant="outline" onPress={handleReset} style={styles.actionBtn} />
            <Button title="Apply Filters" onPress={handleApply} style={styles.actionBtn} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '85%',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  close: {
    fontSize: 22,
    color: colors.textSecondary,
    padding: 4,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
    marginTop: 4,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.offWhite,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.white,
    fontWeight: '600',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
  },
  switchLabel: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  actionBtn: {
    flex: 1,
  },
});
