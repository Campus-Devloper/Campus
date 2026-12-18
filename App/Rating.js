import { StyleSheet, Text, View } from 'react-native';

export default function Rating() {
  return (
    <View style={styles.page}>
      <Text style={styles.title}>Rating</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
  },
});
