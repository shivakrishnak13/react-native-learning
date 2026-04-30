import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import BottomTabNavigator from "./BottomTabNavigator";
import ProductScreen from "../screens/ProductScreen";
import CounterScreen from "../screens/CounterScreen";
import LoginScreen from "../screens/LoginScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <Stack.Navigator>
            {/* <Stack.Screen name="Main" component={BottomTabNavigator} options={{ headerShown: false }} /> */}
            {/* <Stack.Screen name="Home" component={HomeScreen} /> */}
            {/* <Stack.Screen name="Product" component={ProductScreen} /> */}
            {/* <Stack.Screen name="Counter" component={CounterScreen} /> */}
            <Stack.Screen name="Login" component={LoginScreen} />
        </Stack.Navigator>
    )
}