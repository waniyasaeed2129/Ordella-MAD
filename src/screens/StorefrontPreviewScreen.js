import React from 'react';
import { Image, Text, View } from 'react-native';
import { Screen, Card, Button, Pill } from '../components/UI';
import { useShop } from '../context/ShopContext';
import { colors } from '../theme';
export default function StorefrontPreviewScreen({navigation}) {
 const {shop,products}=useShop();
 const visible=products.filter(p=>p.active);
 const fontFamily=shop.font==='Lora'||shop.font==='Playfair Display'?'serif':'sans-serif';
 return <Screen style={{paddingHorizontal:14}}>
  <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:12}}><Text style={{fontSize:12,color:colors.muted,fontWeight:'700'}}>CUSTOMER VIEW · PREVIEW</Text><Pill text="Preview only" tone="blue"/></View>
  <Card style={{padding:0,overflow:'hidden'}}>
   <View style={{height:155,backgroundColor:colors.goldSoft,alignItems:'center',justifyContent:'center'}}>{shop.banner?<Image source={{uri:shop.banner}} style={{width:'100%',height:'100%'}} resizeMode="cover"/>:<Text style={{fontSize:42}}>🥐</Text>}</View>
   <View style={{padding:17}}>
    <View style={{flexDirection:'row',alignItems:'center',gap:12,marginTop:-38,marginBottom:12}}><View style={{width:76,height:76,borderRadius:18,borderWidth:3,borderColor:colors.white,backgroundColor:colors.paper,overflow:'hidden',alignItems:'center',justifyContent:'center'}}>{shop.logo?<Image source={{uri:shop.logo}} style={{width:76,height:76}}/>:<Text style={{fontSize:30}}>🍰</Text>}</View></View>
    <Text style={{fontSize:25,fontWeight:'800',fontFamily,color:colors.ink}}>{shop.name}</Text>
    <Text style={{fontSize:12,color:colors.gold,fontWeight:'700',marginTop:4}}>{shop.category}</Text>
    <Text style={{fontSize:14,fontFamily,color:colors.muted,lineHeight:21,marginTop:9}}>{shop.description}</Text>
    <Text style={{fontSize:12,color:colors.muted,marginTop:9}}>Contact: {shop.contact}</Text>
   </View>
  </Card>
  <Text style={{fontSize:19,fontWeight:'800',color:colors.ink,marginTop:10,marginBottom:12}}>Our menu</Text>
  {visible.length===0?<Card><Text style={{color:colors.muted}}>No products are currently available.</Text></Card>:visible.map(p=><Card key={p.id}><View style={{flexDirection:'row',gap:12,alignItems:'center'}}><View style={{width:78,height:78,borderRadius:13,backgroundColor:colors.goldSoft,overflow:'hidden',alignItems:'center',justifyContent:'center'}}>{p.image?<Image source={{uri:p.image}} style={{width:78,height:78}}/>:<Text style={{fontSize:30}}>{p.emoji||'🛍️'}</Text>}</View><View style={{flex:1}}><Text style={{fontWeight:'800',fontSize:15,color:colors.ink}}>{p.name}</Text><Text style={{fontSize:12,color:colors.muted,marginTop:4}}>{p.description||p.category}</Text><Text style={{fontWeight:'800',color:colors.gold,marginTop:7}}>Rs. {Number(p.price).toLocaleString('en-PK')}</Text></View></View></Card>)}
  <Button title="Back to seller dashboard" onPress={()=>navigation.navigate('Dashboard')}/>
 </Screen>;
}
