import { useContext } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { AuthContext } from "../contexts/authContext";
import { COLORS } from "../constants/theme";
import LinkedOutBrand from "../components/LinkedOutBrand";
import CreatedPost from "../screens/CreatedPost";
import Login from "../screens/Login";
import MainTabs from "./MainTabs";
import PostDetail from "../screens/PostDetail";
import Profile from "../screens/Profile";
import Register from "../screens/Register";

const Stack = createNativeStackNavigator();

function SplashScreen() {
  return (
    <View style={styles.splashContainer}>
      <LinkedOutBrand />
      <Text style={styles.splashText}>Preparing your network preview...</Text>
      <ActivityIndicator color={COLORS.brand} size="small" />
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
          animation: "slide_from_right",
          contentStyle: { backgroundColor: COLORS.background },
          headerShown: false,
        }}
      >
        {isSignedIn ? (
          <>
            <Stack.Screen component={MainTabs} name="Tabs" />
            <Stack.Screen component={CreatedPost} name="CreatedPost" />
            <Stack.Screen component={PostDetail} name="PostDetail" />
            <Stack.Screen component={Profile} name="ProfileDetail" />
          </>
        ) : (
          <>
            <Stack.Screen component={Login} name="Login" />
            <Stack.Screen component={Register} name="Register" />
          </>
        )}
      </Stack.Navigator>
    </>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    alignItems: "center",
    backgroundColor: COLORS.background,
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  splashText: {
    color: COLORS.textMuted,
    fontSize: 15,
    marginBottom: 16,
    marginTop: 14,
  },
});
