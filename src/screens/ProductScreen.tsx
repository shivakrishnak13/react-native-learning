import { useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Text, View } from "react-native";

type RootStackParamList = {
  Home: undefined;
  Product: { id: number; name: string };
};

type RouteProps = RouteProp<RootStackParamList, "Product">

export default function ProductScreen() {

    const route = useRoute<RouteProps>();
    const params = route.params;

    return (
        <View>
            <Text>Product Details:</Text>
            <Text>{params.id}</Text>
            <Text>{params.name}</Text>
        </View>
    )
}