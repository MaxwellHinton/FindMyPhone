import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const handleFindPress = () => {
    Alert.alert('Find button pressed');
    // Later: play sound through phone speakers here
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={handleFindPress}>
        <Text style={styles.buttonText}>Find</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 20,
    paddingHorizontal: 50,
    borderRadius: 12,
    elevation: 2,
  },
  buttonText: {
    color: 'white',
    fontSize: 22,
    fontWeight: '600',
  },
});

