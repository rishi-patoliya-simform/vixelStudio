import type { ComponentRef, Ref } from 'react';
import type { FlatList, FlatListProps } from 'react-native';

export type ListRef<T> = ComponentRef<typeof FlatList<T>>;
/** FlatList props plus a `ref` (React 19 passes it as a prop), e.g. to scroll programmatically. */
export type ListProps<T> = FlatListProps<T> & { ref?: Ref<ListRef<T>> };
