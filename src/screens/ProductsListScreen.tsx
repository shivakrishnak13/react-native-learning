import { useFocusEffect } from "@react-navigation/native";
import React, { useState } from "react";
import { Button, FlatList, Image, ScrollView, Text, View } from "react-native";
import { fetchProducts } from "../services/productApi";
import { useQuery } from "@tanstack/react-query";
import { ProductType } from "../types/products";

export default function ProductsListScreen() {

    // const [loader, setLoader] = useState<boolean>(true);
    // const [products, setProducts] = useState<any>(null);

    // const getProducts = async () => {
    //     try {
    //         const res = await fetchProducts();
    //         console.log(res)
    //         setProducts(res)
    //         setLoader(false)
    //     } catch (error) {
    //         console.log(error)
    //     }
    // }

    // useFocusEffect(
    //     React.useCallback(() => {
    //         getProducts()
    //     }, [])
    // )

    const { isLoading, data, error, refetch } = useQuery<ProductType[]>({
        queryKey: ['products'],
        queryFn: fetchProducts,
    })

    if (isLoading) return <View><Text>Loading Products...</Text></View>
    if (error) return (
        <View>
            <Text>Failed to load products</Text>
            <Button title="Retry" onPress={() => refetch()} />
        </View>
    )
    if (data?.length === 0) return <View><Text>No products available</Text></View>

    return <ScrollView>
        {
            data?.map((product) => {
                return (
                    <View key={product.id}>
                        <Image source={{ uri: product.image }} style={{ width: 200, height: 200 }} />
                        <Text>{product.title}</Text>
                        <Text>${product.price}</Text>
                        <Text>Description: {product.description}</Text>
                    </View>
                )
            })
        }
    </ScrollView>
}