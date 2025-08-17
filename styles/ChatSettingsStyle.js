// ChatListStyle.js (create this if it doesn't exist)
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  chatContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff', // Add background color
  },
  textLabel: {
    fontSize: 20,
    fontFamily: 'bold', // Make sure this font is loaded
  },
});