import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

// All icons are drawn with core components only (no icon libraries).

export function EyeIcon({ hidden = true, color = colors.icon, size = 20 }) {
  const eyeWidth = size * 0.8;
  const eyeHeight = size * 0.5;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View
        style={{
          width: eyeWidth,
          height: eyeHeight,
          borderWidth: 1.4,
          borderColor: color,
          borderRadius: eyeHeight,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: 4,
          height: 4,
          borderRadius: 2,
          backgroundColor: color,
        }}
      />
      {hidden ? (
        <View
          style={{
            position: 'absolute',
            width: 1.4,
            height: size,
            backgroundColor: color,
            transform: [{ rotate: '45deg' }],
          }}
        />
      ) : null}
    </View>
  );
}

export function CalendarIcon({ color = colors.icon, size = 15 }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderWidth: 1.3,
        borderColor: color,
        borderRadius: 3,
        paddingTop: size * 0.2,
        alignItems: 'center',
      }}
    >
      <View
        style={{
          position: 'absolute',
          top: size * 0.28,
          width: size,
          height: 1.3,
          backgroundColor: color,
        }}
      />
      <View style={{ flexDirection: 'row', marginTop: size * 0.18 }}>
        <View style={{ width: 2.4, height: 2.4, borderRadius: 1, backgroundColor: color, marginRight: 3 }} />
        <View style={{ width: 2.4, height: 2.4, borderRadius: 1, backgroundColor: color }} />
      </View>
    </View>
  );
}

export function BackArrow({ color = colors.text, size = 20 }) {
  return (
    <View style={{ width: size, height: size, justifyContent: 'center' }}>
      <View style={{ width: size, height: 1.8, backgroundColor: color, borderRadius: 1 }} />
      <View
        style={{
          position: 'absolute',
          width: size * 0.45,
          height: 1.8,
          backgroundColor: color,
          borderRadius: 1,
          transform: [{ rotate: '-45deg' }],
          left: 0,
          top: size * 0.34,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: size * 0.45,
          height: 1.8,
          backgroundColor: color,
          borderRadius: 1,
          transform: [{ rotate: '45deg' }],
          left: 0,
          top: size * 0.62,
        }}
      />
    </View>
  );
}

export function GoogleIcon({ size = 17 }) {
  return (
    <Text style={{ fontSize: size, fontWeight: '800', color: colors.google, includeFontPadding: false }}>
      G
    </Text>
  );
}

export function FacebookIcon({ size = 18 }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.facebook,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ color: colors.white, fontWeight: '800', fontSize: size * 0.68, includeFontPadding: false }}>
        f
      </Text>
    </View>
  );
}

export function FlagAndChevron() {
  return (
    <View style={styles.flagBox}>
      <Text style={styles.flag}>{'\uD83C\uDDEC\uD83C\uDDE7'}</Text>
      <Text style={styles.chevron}>{'\u25BE'}</Text>
    </View>
  );
}

export function LogoMark({ size = 22 }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View style={{ width: size * 0.5, height: size * 0.16, borderRadius: 2, backgroundColor: colors.white }} />
      <View
        style={{
          width: size * 0.32,
          height: size * 0.16,
          borderRadius: 2,
          backgroundColor: colors.white,
          marginTop: size * 0.13,
          alignSelf: 'flex-start',
          marginLeft: size * 0.25,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flagBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
    marginRight: 10,
    borderRightWidth: 1,
    borderRightColor: colors.divider,
  },
  flag: {
    fontSize: 15,
  },
  chevron: {
    fontSize: 9,
    color: colors.icon,
    marginLeft: 4,
  },
});
