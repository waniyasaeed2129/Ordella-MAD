import React from 'react';
import { Text,Alert } from 'react-native';
import { Screen,Heading,Card,Button } from '../components/UI';
import { colors } from '../theme';
export default function SettingsScreen({navigation}) {
 const rows=['Business information','Storefront preferences','Notifications','Help and support'];
 return <Screen><Heading title="Settings" subtitle="Manage your Ordella account and preferences."/><Card>{rows.map((r,i)=><Text key={r} onPress={()=>Alert.alert(r,'This section is a static placeholder for the first deliverable.')} style={{paddingVertical:15,borderBottomWidth:i===rows.length-1?0:1,borderBottomColor:colors.line,color:colors.ink,fontWeight:'600'}}>{r}  ›</Text>)}</Card><Button title="Log out" variant="outline" onPress={()=>navigation.reset({index:0,routes:[{name:'Welcome'}]})}/></Screen>;
}