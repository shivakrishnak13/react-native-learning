import { Camera, PermissionResponse } from "expo-camera";
import { useEffect, useState } from "react";
import { Button, Text, View } from "react-native";

export default function CameraScreen() {

    const [cameraPermission, setCameraPermission] = useState<PermissionResponse>()

    const getCameraPermission = async () => {
        const permission = await Camera.getCameraPermissionsAsync();
        setCameraPermission(permission)
    }

    const requestCamera = async () => {
        const permission = await Camera.requestCameraPermissionsAsync();
        setCameraPermission(permission)
    }

    useEffect(() => {
        getCameraPermission();
    }, [])



    return (
        <View>
            {
                cameraPermission?.granted ? (
                    <View>
                        <Text>Camera access granted</Text>
                    </View>
                ) : (
                    <View>
                        <Button title="Allow Camera" onPress={requestCamera} />
                    </View>
                )
            }
        </View>
    )
}