import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Menu, Button, List, useTheme } from 'react-native-paper';

export interface SortOption {
  id: string;
  label: string;
}

interface SortMenuProps {
  options: SortOption[];
  selectedId: string;
  onSelect: (sortId: string) => void;
  buttonLabel?: string;
}

export default function SortMenu({ options, selectedId, onSelect, buttonLabel = 'Sort' }: SortMenuProps) {
  const theme = useTheme();
  const [visible, setVisible] = useState(false);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const handleSelect = (sortId: string) => {
    onSelect(sortId);
    closeMenu();
  };

  const selectedOption = options.find((opt) => opt.id === selectedId);

  return (
    <View style={styles.container}>
      <Menu
        visible={visible}
        onDismiss={closeMenu}
        anchor={
          <Button
            mode="outlined"
            onPress={openMenu}
            icon="sort"
            contentStyle={styles.buttonContent}
          >
            {selectedOption ? selectedOption.label : buttonLabel}
          </Button>
        }
      >
        {options.map((option) => (
          <Menu.Item
            key={option.id}
            onPress={() => handleSelect(option.id)}
            title={option.label}
            leadingIcon={option.id === selectedId ? 'check' : undefined}
            titleStyle={option.id === selectedId ? { color: theme.colors.primary } : undefined}
          />
        ))}
      </Menu>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonContent: {
    flexDirection: 'row-reverse',
  },
});
