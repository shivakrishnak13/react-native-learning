import { Button, Text, View } from "react-native";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { addItem, removeItem } from "../redux/slices/cartSlice";

export default function CartScreen() {

    const { items } = useAppSelector(state => state.cartReducer);
    const dispatch = useAppDispatch();

    return (
        <View>
            <Text>Cart Count: {items} </Text>
            <Button title="Add Item" onPress={() => dispatch(addItem())} /> 
            <Button title="Remove Item" onPress={() => dispatch(removeItem())} /> 
        </View>
    )
}