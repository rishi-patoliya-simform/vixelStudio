import React from 'react';
import { View } from 'react-native';
import { Svgs } from '../../../assets';
import {
  EmptyState,
  ErrorState,
  Icon,
  LoadingState,
  Pressable,
  ScrollView,
  Skeleton,
  Text
} from '../../../components';
import { Strings } from '../../../constants';
import { useTheme } from '../../../hooks';
import { Typography, type TypographyToken } from '../../../theme';
import styleSheet from './ComponentGalleryStyles';
import componentSections from './sections';
import useComponentGallery from './useComponentGallery';
import type { SvgName } from '../../../assets';

const TOKENS = Object.keys(Typography) as TypographyToken[];
const ICONS = Object.keys(Svgs) as SvgName[];

/**
 * Dev-only gallery where every shared component is reviewed (`?section=<Name>` shows one section).
 * @returns {React.ReactElement} A React element.
 */
const ComponentGalleryScreen: React.FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);
  const { sections } = useComponentGallery();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      testID="screen.ComponentGallery"
    >
      {sections.includes('Text') && (
        <View style={styles.section}>
          <Text variant="heading20">{Strings.Gallery.text}</Text>
          {TOKENS.filter((token) => !token.startsWith('emoji')).map((token) => (
            <Text key={token} variant={token}>
              {`${token} ${Strings.Gallery.sample}`}
            </Text>
          ))}
        </View>
      )}
      {sections.includes('Icons') && (
        <View style={styles.section}>
          <Text variant="heading20">{Strings.Gallery.icons}</Text>
          <View style={styles.row}>
            {ICONS.map((name) => (
              <Icon key={name} name={name} size={24} color="primary" />
            ))}
          </View>
        </View>
      )}
      {sections.includes('States') && (
        <View style={styles.section}>
          <Text variant="heading20">{Strings.Gallery.states}</Text>
          <View style={styles.box}>
            <EmptyState title={Strings.Gallery.emptyTitle} message={Strings.Gallery.emptyMessage} />
          </View>
          <View style={styles.box}>
            <ErrorState
              title={Strings.Gallery.errorTitle}
              message={Strings.Gallery.errorMessage}
              actionLabel={Strings.Gallery.retry}
              onAction={() => undefined}
            />
          </View>
          <View style={styles.box}>
            <LoadingState label={Strings.Gallery.loading} />
          </View>
        </View>
      )}
      {sections.includes('Skeleton') && (
        <View style={styles.section}>
          <Text variant="heading20">{Strings.Gallery.skeleton}</Text>
          <View style={styles.row}>
            <Skeleton variant="circle" height={44} />
            <View>
              <Skeleton variant="line" width={160} height={14} />
              <Skeleton variant="line" width={100} height={12} style={styles.secondLine} />
            </View>
          </View>
          <Skeleton height={120} />
        </View>
      )}
      {sections.includes('Pressable') && (
        <View style={styles.section}>
          <Text variant="heading20">{Strings.Gallery.pressable}</Text>
          <View style={styles.row}>
            <Pressable pressScale={0.97} guardMs={300}>
              <Text variant="button" color="primary">
                {Strings.Gallery.pressMe}
              </Text>
            </Pressable>
          </View>
        </View>
      )}
      {Object.entries(componentSections).map(([name, Section]) =>
        sections.includes(name) ? (
          <View key={name} style={styles.section}>
            <Section />
          </View>
        ) : null
      )}
    </ScrollView>
  );
};

export default ComponentGalleryScreen;
