import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  chatContainer: {
    flex: 1,
    backgroundColor: '#e5ddd5',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#075e54',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  backButton: {
    color: 'white',
    fontSize: 24,
    marginRight: 15,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 15,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerName: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerStatus: {
    color: 'lightgray',
    fontSize: 12,
  },
  headerIcon: {
    color: 'white',
    fontSize: 24,
  },
  messagesList: {
    padding: 10,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'flex-end',
  },
  myMessage: {
    justifyContent: 'flex-end',
  },
  otherMessage: {
    justifyContent: 'flex-start',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  messageBubble: {
    maxWidth: '70%',
    padding: 10,
    borderRadius: 10,
    marginBottom: 5,
  },
  myBubble: {
    backgroundColor: '#dcf8c6',
    marginLeft: 10,
  },
  otherBubble: {
    backgroundColor: 'white',
    marginRight: 10,
  },
  messageText: {
    fontSize: 16,
    marginBottom: 5,
  },
  messageTime: {
    fontSize: 10,
    color: '#666',
    textAlign: 'right',
  },
  inputContainer: {
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: 'white',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  // Updated emoji button styles
  emojiButton: {
    padding: 8,
    marginRight: 4,
    borderRadius: 24,
    backgroundColor: 'transparent',
  },
  // Updated camera button styles
  cameraButton: {
    padding: 8,
    marginRight: 4,
    borderRadius: 24,
    backgroundColor: 'transparent',
  },
  messageInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginHorizontal: 4,
    fontSize: 16,
    maxHeight: 100,
    backgroundColor: '#f5f5f5',
  },
  sendButton: {
    padding: 8,
    marginLeft: 4,
    borderRadius: 24,
    backgroundColor: '#075e54',
  },
  sendIcon: {
    color: 'white',
    fontSize: 20,
    padding: 2,
  },
  voiceButton: {
    padding: 8,
    marginLeft: 4,
    borderRadius: 24,
    backgroundColor: 'transparent',
  },
  voiceIcon: {
    color: '#075e54',
    fontSize: 24,
  },
  emojiPicker: {
    height: 250,
    backgroundColor: '#f5f5f5',
  },
  // Style for when emoji picker is active
  activeEmojiButton: {
    backgroundColor: '#e5e5e5',
  },
  // Style for when camera button is pressed
  activeCameraButton: {
    backgroundColor: '#e5e5e5',
  },
});