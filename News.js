import { StyleSheet, Text, View } from 'react-native';

export default function News() {
  return (
    <View style={styles.page}>
      <Text style={styles.title}>News</Text>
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
