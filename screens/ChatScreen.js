import React, { useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  TextInput, 
  Image, 
  KeyboardAvoidingView,
  Platform 
} from 'react-native';
import { styles } from '../styles/ChatStyle';
import { MaterialIcons } from '@expo/vector-icons';

const ChatScreen = ({navigation}) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: '1',
      text: 'Hey there! How are you doing?',
      time: '10:30 AM',
      isMe: false,
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      id: '2',
      text: "I'm good, thanks! How about you?",
      time: '10:32 AM',
      isMe: true,
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      id: '3',
      text: 'Doing well! Just working on some React Native projects.',
      time: '10:33 AM',
      isMe: false,
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      id: '4',
      text: 'That sounds interesting! What kind of app are you building?',
      time: '10:35 AM',
      isMe: true,
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
  ]);

  const handleSend = () => {
    if (message.trim() === '') return;
    
    const newMessage = {
      id: Date.now().toString(),
      text: message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    };
    
    setMessages([newMessage, ...messages]);
    setMessage('');
  };

  const renderMessage = ({ item }) => (
    <View style={[
      styles.messageContainer,
      item.isMe ? styles.myMessage : styles.otherMessage
    ]}>
      {!item.isMe && (
        <Image
          source={{ uri: item.avatar }}
          style={styles.avatar}
        />
      )}
      <View style={[
        styles.messageBubble,
        item.isMe ? styles.myBubble : styles.otherBubble
      ]}>
        <Text style={styles.messageText}>{item.text}</Text>
        <Text style={styles.messageTime}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
    >
      <View style={styles.chatContainer}>
        {/* Header */}
        <View style={styles.chatHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>←</Text>
          </TouchableOpacity>
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/women/44.jpg' }}
            style={styles.headerAvatar}
          />
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerName}>Sarah Johnson</Text>
            <Text style={styles.headerStatus}>online</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.headerIcon}>⋮</Text>
          </TouchableOpacity>
        </View>

        {/* Messages List */}
        <FlatList
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.messagesList}
          inverted
        />

        {/* Message Input */}
        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.attachmentButton}>
            <Text style={styles.attachmentIcon}>+</Text>
          </TouchableOpacity>
          <TextInput
            style={styles.messageInput}
            placeholder="Type a message"
            placeholderTextColor="#999"
            value={message}
            onChangeText={setMessage}
            multiline
          />
          {message.trim().length > 0 ? (
            <TouchableOpacity 
              style={styles.sendButton} 
              onPress={handleSend}
            >
              <Text style={styles.sendIcon}>➤</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.voiceButton}>
              <Text style={styles.voiceIcon}>
                <MaterialIcons  name="keyboard-voice" size={24} color="#075e54"/>
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ChatScreen;