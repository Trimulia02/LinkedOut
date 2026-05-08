import { useContext } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { AuthContext } from "../contexts/AuthContext";
import Home from "../screens/Home";
import Login from "../screens/Login";
import Register from "../screens/Register";
import CreatedPost from "../screens/CreatedPost";
import PostDetail from "../screens/PostDetail";
import Search from "../screens/Search";
import Profile from "../screens/Profile";
import LinkedOutBrand from "../components/LinkedOutBrand";

const Stack = createNativeStackNavigator();

function SplashScreen() {
  return (
    <View style={styles.splashContainer}>
      <LinkedOutBrand />
      <Text style={styles.splashText}>Preparing your network preview...</Text>
      <ActivityIndicator color="#0A66C2" size="small" />
    </View>
  );
}

export default function RootStack() {
  const { hydrated, isSignedIn } = useContext(AuthContext);

  if (!hydrated) {
    return (
      <>
        <StatusBar style="dark" />
        <SplashScreen />
      </>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack.Navigator
        screenOptions={{
          animation: "fade_from_bottom",
          headerShown: false,
        }}
      >
        {isSignedIn ? (
          <>
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="CreatedPost" component={CreatedPost} />
            <Stack.Screen name="PostDetail" component={PostDetail} />
            <Stack.Screen name="Search" component={Search} />
            <Stack.Screen name="Profile" component={Profile} />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Register" component={Register} />
          </>
        )}
      </Stack.Navigator>
    </>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    alignItems: "center",
    backgroundColor: "#F4F8FB",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  splashText: {
    color: "#475569",
    fontSize: 15,
    marginBottom: 16,
    marginTop: 14,
  },
});
