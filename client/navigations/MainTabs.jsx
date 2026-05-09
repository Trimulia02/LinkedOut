import { Feather } from "@expo/vector-icons";
import { useContext } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { AuthContext } from "../contexts/authContext";
import { COLORS } from "../constants/theme";
import AppAvatar from "../components/AppAvatar";
import Home from "../screens/Home";
import Profile from "../screens/Profile";
import Search from "../screens/Search";

const Tab = createBottomTabNavigator();

function CreatePostShortcut() {
  return null;
}

function ViewerProfileTab() {
  const { activeUser } = useContext(AuthContext);

  return <Profile defaultUserId={activeUser?.id} isViewerProfile />;
}

export default function MainTabs() {
  const { activeUser } = useContext(AuthContext);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.text,
        tabBarInactiveTintColor: COLORS.textSoft,
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontSize: 11,
        },
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
          height: 60,
        },
        tabBarIcon: ({ focused, color, size }) => {
          if (route.name === "Home") {
            return <Feather color={color} name="home" size={size} />;
          }

          if (route.name === "Network") {
            return <Feather color={color} name="users" size={size} />;
          }

          if (route.name === "Post") {
            return <Feather color={color} name="plus-square" size={size} />;
          }

          return (
            <AppAvatar bordered={focused} size={22} user={activeUser} />
          );
        },
      })}
    >
      <Tab.Screen component={Home} name="Home" />
      <Tab.Screen component={Search} name="Network" />
      <Tab.Screen
        component={CreatePostShortcut}
        listeners={({ navigation }) => ({
          tabPress: (event) => {
            event.preventDefault();
            navigation.navigate("CreatedPost");
          },
        })}
        name="Post"
      />
      <Tab.Screen component={ViewerProfileTab} name="Me" />
    </Tab.Navigator>
  );
}
