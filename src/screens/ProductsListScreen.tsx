import { useFocusEffect } from "@react-navigation/native";
import React, { useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { fetchProducts } from "../services/productApi";

export default function ProductsListScreen() {

    const [loader, setLoader] = useState<boolean>(true);
    const [products, setProducts] = useState<any>(null);

    const getProducts = async () => {
        try {
            const res = await fetchProducts();
            console.log(res)
            setProducts(res)
            setLoader(false)
        } catch (error) {
            console.log(error)
        }
    }

    useFocusEffect(
        React.useCallback(() => {
            getProducts()
        }, [])
    )


    return <ScrollView>

        {
            loader ? <Text>Loading...</Text> : (
                products?.map((product) => {
                    return (
                        <View key={product.id}>
                            <Image source={{ uri: product.image }} style={{ width: 200, height: 200 }} />
                            <Text>{product.title}</Text>
                            <Text>${product.price}</Text>
                            <Text>Description: {product.description}</Text>
                        </View>
                    )
                })
            )
        }
    </ScrollView>
}