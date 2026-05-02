import { useContext, useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function LoginScreen() {

    const context = useContext(AuthContext)

    if (!context) throw new Error('Something wrong with Auth Context');
    const { user, login, logout } = context; 
    const [ value, setValue ] = useState<string>('');
    console.log(user)

    return (
        <View>
            
            { user? <Text>User: {user}</Text> : <TextInput value={value} onChangeText={setValue} />}
            { user? <Button title="Logout" onPress={logout} /> : <Button title="Login" onPress={() => login(value)} />}

        </View>
    )
}