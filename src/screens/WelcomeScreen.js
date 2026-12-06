import React from 'react';
import { View, Text } from 'react-native';
import { Brand, Button, Screen } from '../components/UI';
import { colors } from '../theme';
export default function WelcomeScreen({ navigation }) {
  return <Screen style={{justifyContent:'center'}}>
    <Brand subtitle="A little shop. A lot of possibility." />
    <View style={{backgroundColor:colors.ink,borderRadius:28,padding:26,minHeight:290,justifyContent:'center',marginBottom:28}}>
      <Text style={{fontSize:54,marginBottom:18}}>🛍️</Text>
      <Text style={{fontSize:31,lineHeight:38,fontWeight:'800',color:colors.paper}}>Your business, beautifully organised.</Text>
      <Text style={{fontSize:15,lineHeight:23,color:'#D7CEBF',marginTop:12}}>Build your shop, share one link, and manage every order in one place.</Text>
      <View style={{flexDirection:'row',marginTop:22,gap:8}}>
        {['Set up','Share','Manage'].map(x=><View key={x} style={{backgroundColor:'#3A362F',paddingHorizontal:12,paddingVertical:8,borderRadius:30}}><Text style={{color:'#F5EBDD',fontSize:12,fontWeight:'700'}}>{x}</Text></View>)}
      </View>
    </View>
    <Button title="Get started" onPress={()=>navigation.navigate('Signup')} />
    <Button title="I already have an account" variant="outline" onPress={()=>navigation.navigate('Login')} />
  </Screen>;
}