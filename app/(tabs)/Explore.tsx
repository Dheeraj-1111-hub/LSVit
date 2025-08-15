import { StyleSheet, Text, View, FlatList } from 'react-native'
import React from 'react'
import { ScrollView } from 'react-native'
import Header from "../components/Navbar"
import RecommendedForYou from '../components/NewExplore/Recommended'
import TrendingNow from '../components/NewExplore/TrendingNow'
import QuickChallenges from '../components/NewExplore/QuickChallenges'
import CurrentCourse from '../components/NewExplore/CurrentCourse'
import PastCourses from '../components/NewExplore/PastCourses'
const Search = () => {
  return (
    <View style={styles.container}>
      <Header />

      
      <FlatList
        data={[{ id: 'dummy' }]} 
        renderItem={() => null}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <>
            <RecommendedForYou />
            <CurrentCourse />
            <TrendingNow />
            <QuickChallenges />
            <PastCourses />
          </>
        }
        contentContainerStyle={styles.content}
      />

      
      
    </View>
  )
}

export default Search

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827", 
  },
  content: {
    padding: 0,
  },
});
