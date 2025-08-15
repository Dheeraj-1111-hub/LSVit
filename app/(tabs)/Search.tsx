import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import DocumentHelpWizard from '../components/DocTabComps/Wizard'
import { ScrollView } from 'react-native'
import FloatingAssistant from '../../../../Assistant'
import Header from "../components/Navbar"
import LearnFinanceScreen from '../../../../LearnFinance'
import CommunityScreen from '../components/NewCommunity/Groups'
import Leaderboard from '../components/NewCommunity/Leaderboard'
import DiscussionRooms from '../components/NewCommunity/DiscussionRooms'
import PeerFeedback from '../components/NewCommunity/Feedback'
const Search = () => {
  return (
    <View style={styles.container}>
      <Header />

      {/* Scrollable content */}
      <ScrollView contentContainerStyle={styles.content}>
        <CommunityScreen />
        
        <DiscussionRooms />
        <PeerFeedback />
        {/* Add other components here */}
      </ScrollView>

      {/* Floating Chatbot - OUTSIDE ScrollView */}
      
    </View>
  )
}

export default Search

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827", // gray-900
  },
  content: {
    padding: 0,
  },
});
