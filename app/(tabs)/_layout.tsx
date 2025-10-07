import { Feather } from '@expo/vector-icons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from "expo-router";
import { Pressable, View } from "react-native";


export default function TabsLayout() {
    return (
        <Tabs screenOptions={{
            headerTitle: "Dailt Quran Verse",
            headerTitleAlign: "center",
            headerRight:() => (
                <View style={{marginRight:10}}>
                    <Pressable onPress={() => alert("This is a button!")}>
                        <Feather name="bell" size={22} color="black" />
                    </Pressable>   

                </View>
            ),
        }}>
            <Tabs.Screen name="index" options={{ title: "Quran Verse",tabBarIcon:()=> <FontAwesome5 name="quran" size={24} color="black" />}} />
            <Tabs.Screen name="story" options={{ title: "Quran Story",tabBarIcon:()=> <MaterialIcons name="history-edu" size={24} color="black" /> }} />       
        </Tabs>
    )
}