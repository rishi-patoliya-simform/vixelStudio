import type { ComponentProps, ComponentRef } from 'react';
import type { TextInput as RNTextInput } from 'react-native';

export type TextInputProps = ComponentProps<typeof RNTextInput>;
export type TextInputRef = ComponentRef<typeof RNTextInput>;
