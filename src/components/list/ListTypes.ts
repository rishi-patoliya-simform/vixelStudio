import type { ComponentRef } from 'react';
import type { FlatList, FlatListProps } from 'react-native';

export type ListProps<T> = FlatListProps<T>;
export type ListRef<T> = ComponentRef<typeof FlatList<T>>;
