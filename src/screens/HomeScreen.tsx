import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Button, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import LoginScreen from "./LoginScreen";

type RootStackParamList = {
    Home: undefined;
    Product: { id: number; name: string };
    Counter: undefined;
    Cart: undefined;
    ProductList: undefined;
    Camera: undefined;
    Image: undefined;
};

type NavigationProps = NativeStackNavigationProp<RootStackParamList, "Home">

export default function HomeScreen() {

    const products = [
        { id: 101, name: "MacBook" },
        { id: 102, name: "Xiaomi Notebook" },
        { id: 103, name: "Acer" },
        { id: 104, name: "HP pavilion" },
        { id: 105, name: "Dell" },
    ];

    const navigation = useNavigation<NavigationProps>();

    return (
        <ScrollView>
            <LoginScreen />
            <View>
                <Button title="Counter" onPress={() => navigation.navigate('Counter')} />
                <Button title="Cart" onPress={() => navigation.navigate('Cart')} />
                <Button title="Products list" onPress={() => navigation.navigate('ProductList')} />
                <Button title="Camera" onPress={() => navigation.navigate('Camera')} />
                <Button title="Image" onPress={() => navigation.navigate('Image')} />
            </View>

            {
                products.map((product) => {
                    return (
                        <View key={product.id} style={styles.productCard} >
                            <Text>{product.id}</Text>
                            <Text style={styles.title} >{product.name}</Text>
                            <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Product', product)}>
                                <Text style={{ color: 'white' }}>Go to Product</Text>
                            </TouchableOpacity>
                        </View>
                    )
                })
            }
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    productCard: {
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: 'red',
        padding: 10,
        margin: 10,
    },
    title: {
        fontStyle: 'italic',
        fontWeight: 'bold',
    },
    btn: {
        padding: 10,
        backgroundColor: 'teal',
        marginTop: 5,
    }
})