import { Stack } from "expo-router";

export default function Layout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: { ImageBackground: "#44b1b4ff" },
                headerTintColor: "#2085d8ff",
                headerTitleStyle: { fontWeight: "bold" },
            }}
        />
    );
}