import { Stack } from "expo-router";
import { DarkTheme, ThemeProvider } from "@react-navigation/native";
import { PaperProvider } from "react-native-paper";
export default function RootLayout(){
    const myTheme = {
        ...DarkTheme,
        colors: {
            ...DarkTheme.colors,
            primary:"#fff",
            secondary:"#E5E5E5"
        }
    }
    return (
        
        <ThemeProvider value={myTheme}> 
                <PaperProvider>
                    <Stack screenOptions={{headerShown:false}}/>
                </PaperProvider>
            </ThemeProvider>
    )
}