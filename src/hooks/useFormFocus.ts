import { useRef } from 'react';
import type { TextInputRef } from '../components';

type SubmitBehavior = 'submit' | 'blurAndSubmit' | 'newline';

/**
 * The props one field of a form takes from the shared focus chain.
 */
export interface FormFieldFocusProps {
  ref: (node: TextInputRef | null) => void;
  returnKeyType: 'next' | 'done';
  submitBehavior: SubmitBehavior;
  onSubmitEditing: () => void;
}

/**
 * Shared form focus chain: refs in field order, the return key moves to the next field and the
 * last field submits. Every form of the app uses it.
 * @param {readonly T[]} order - Field names in screen order.
 * @param {(focusField: (name: T) => void) => void} onSubmit - Called when the return key is pressed on the last field.
 * @returns {{ getFieldProps: (name: T) => FormFieldFocusProps, focusField: (name: T) => void }} Helpers.
 */
const useFormFocus = <T extends string>(
  order: readonly T[],
  onSubmit: (focusField: (name: T) => void) => void
) => {
  const fields = useRef<Partial<Record<T, TextInputRef | null>>>({});

  /**
   * Focuses a field by name.
   * @param {T} name - The field name.
   * @returns {void}
   */
  const focusField = (name: T): void => {
    fields.current[name]?.focus();
  };

  /**
   * Builds the focus props of one field.
   * @param {T} name - The field name.
   * @returns {FormFieldFocusProps} The props to spread on the TextInput.
   */
  const getFieldProps = (name: T): FormFieldFocusProps => {
    const index = order.indexOf(name);
    const next = order[index + 1];
    const isLast = next === undefined;
    return {
      ref: (node) => {
        fields.current[name] = node;
      },
      returnKeyType: isLast ? 'done' : 'next',
      submitBehavior: isLast ? 'blurAndSubmit' : 'submit',
      onSubmitEditing: () => (isLast ? onSubmit(focusField) : focusField(next))
    };
  };

  return { getFieldProps, focusField };
};

export default useFormFocus;
