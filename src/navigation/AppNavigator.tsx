import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import BottomTabNavigator from "./BottomTabNavigator";
import ProductScreen from "../screens/ProductScreen";
import CounterScreen from "../screens/CounterScreen";
import LoginScreen from "../screens/LoginScreen";
import CartScreen from "../screens/CartScreen";
import ProductsListScreen from "../screens/ProductsListScreen";
import CameraScreen from "../screens/CameraScreen";
import ImageScreen from "../screens/ImageScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Main" component={BottomTabNavigator} options={{ headerShown: false }} />
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Product" component={ProductScreen} />
            <Stack.Screen name="Counter" component={CounterScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Cart" component={CartScreen} />
            <Stack.Screen name="ProductList" component={ProductsListScreen} />
            <Stack.Screen name="Camera" component={CameraScreen} />
            <Stack.Screen name="Image" component={ImageScreen} />
        </Stack.Navigator>
    )
}