// Pressable для интерактива внутри читалки: обычное поведение плюс метка
// «тап пришёлся на кнопку» — чтобы обёртка контента не переключала шапку.
import React from 'react';
import { Pressable as RNPressable, PressableProps } from 'react-native';
import { markInteractiveTouch } from './tapGuard';

export function Pressable({ onPressIn, ...rest }: PressableProps) {
  return (
    <RNPressable
      {...rest}
      onPressIn={(e) => {
        markInteractiveTouch();
        onPressIn?.(e);
      }}
    />
  );
}
