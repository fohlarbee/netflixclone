import { Tabs } from "expo-router";
import {Foundation, MaterialIcons, MaterialCommunityIcons} from "@expo/vector-icons"

export default function TabsLayout(){
    return (
        <Tabs screenOptions={{
            headerShown: false, 
            tabBarActiveTintColor:"tomato"
            }}>
            <Tabs.Screen name='index'
            options={{
                title: 'Home',
                headerShown: false,
                tabBarIcon: ({color, size}) => <Foundation name='home' size={size } color={color}/>
            }}/>

            <Tabs.Screen
            name='newAndHot'
            options={{
                title: 'New & Hot',
                tabBarIcon: ({ color }) => <MaterialCommunityIcons name="play-box-multiple-outline" size={24} color={color} />,
            }}
            />
            <Tabs.Screen
            name='myNetflix'
            options={{
                title: 'My Netflix',
                tabBarIcon: ({ color }) => <MaterialIcons name="portrait" size={24} color={color} />,
            }}
            />
        </Tabs>   
    )
}