import { View , Text} from "react-native";
import { StyleSheet } from "react-native";
import CreditBridgeScreen from "./(auth)/Signup";
import Home from "./screens/Home";
import LanguageSelectorScreen from "./langSelection";


export default function Index() {
  return (
    <View style={styles.container}>
      <CreditBridgeScreen />
    </View>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
  },
});