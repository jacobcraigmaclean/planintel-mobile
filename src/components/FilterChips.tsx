import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Chip } from 'react-native-paper';

export interface Filter {
  id: string;
  label: string;
  selected: boolean;
}

interface FilterChipsProps {
  filters: Filter[];
  onFilterToggle: (filterId: string) => void;
  style?: any;
}

export default function FilterChips({ filters, onFilterToggle, style }: FilterChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
      style={style}
    >
      {filters.map((filter) => (
        <Chip
          key={filter.id}
          selected={filter.selected}
          onPress={() => onFilterToggle(filter.id)}
          style={styles.chip}
          mode={filter.selected ? 'flat' : 'outlined'}
        >
          {filter.label}
        </Chip>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  chip: {
    marginRight: 8,
  },
});
