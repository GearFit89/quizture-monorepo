import type { ReactNode } from 'react';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';

import { type IconKey, Icons } from '@/lib/icons';

interface IconPropType {
  symbol?: false;
  name: IconKey;
  color?: string;
  size?: number;
  children?: ReactNode;
}

type SymbolPropType = Omit<
  SymbolViewProps,
  'children' | 'color'
> & {
  symbol: true;
  color?: string;
};

type IconProps = IconPropType | SymbolPropType;

export default function Icon(props: IconProps) {
  if (props.symbol) {
    const { symbol, color, ...symbolProps } = props;

    return (
      <SymbolView
        {...symbolProps}
        tintColor={color ?? symbolProps.tintColor}
      />
    );
  }

  const { name, color, size, children } = props;
  const IconComponent = Icons[name];

  if (!IconComponent) {
    console.error('[icon] failed to get icon:', name);
    return null;
  }

  return (
    <IconComponent size={size} color={color}>
      {children}
    </IconComponent>
  );
}