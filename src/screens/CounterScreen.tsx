import { useFocusEffect } from "@react-navigation/native";
import React, { useState } from "react";
import { Button, Text, View } from "react-native";

export default function CounterScreen() {
    const [counter, setCounter] = useState<number>(0);

    useFocusEffect(
        React.useCallback(() => {
            console.log('Screen focused')
        }, [])
    )

    return (
        <View>
            <Text>Counter: {counter}</Text>
            <Button title="Increment" onPress={() => setCounter(counter + 1)}></Button>
            <Button title="Decrement" onPress={() => setCounter(counter - 1)}></Button>
        </View>
    )
}