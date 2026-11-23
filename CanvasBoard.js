import { StyleSheet, Text, View } from 'react-native';

export default function CanvasBoard() {
  return (
    <View style={styles.container}>
      <Text>Canvas Board</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

