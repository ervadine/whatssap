import React from 'react'
import { Button, Text, View } from 'react-native'
import { styles } from '../styles/ChatListStyle'


const ChatListScreen = ({navigation}) => {
    const handleSettings=()=>{
        navigation.navigate('Chat')
    }
  return (
    <View style={styles.chatContainer}>
        <Text style={styles.textLabel}>Chat List Screen</Text>
        <Button title='Got to chat screen' onPress={handleSettings}/>
    </View>
  )
}

export default ChatListScreen

