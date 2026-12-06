import React from 'react';
import { Text, View, Image, Alert, TouchableOpacity } from 'react-native';
import { Screen, Heading, Card, Button, Pill } from '../components/UI';
import { useShop } from '../context/ShopContext';
import { colors } from '../theme';
export default function ProductsScreen({navigation}) {
 const {products,toggleProduct}=useShop();
 const confirmToggle=(p)=>Alert.alert(p.active?'Remove product?':'Restore product?',p.active?'This product will be hidden from your customer storefront.':'This product will become visible again.',[{text:'Cancel',style:'cancel'},{text:p.active?'Remove':'Restore',style:p.active?'destructive':'default',onPress:()=>toggleProduct(p.id)}]);
 return <Screen><Heading title="Your products" subtitle="Manage the items available in your storefront."/><Button title="＋  Add a product" onPress={()=>navigation.navigate('AddProduct')}/>
 {products.map(p=><Card key={p.id} style={{opacity:p.active?1:0.55}}><View style={{flexDirection:'row',alignItems:'center',gap:12}}><View style={{width:58,height:58,borderRadius:13,backgroundColor:colors.goldSoft,alignItems:'center',justifyContent:'center',overflow:'hidden'}}>{p.image?<Image source={{uri:p.image}} style={{width:58,height:58}}/>:<Text style={{fontSize:28}}>{p.emoji||'🛍️'}</Text>}</View><View style={{flex:1}}><Text style={{fontWeight:'800',color:colors.ink,fontSize:14}}>{p.name}</Text><Text style={{color:colors.muted,fontSize:12,marginTop:3}}>{p.category} · Rs. {Number(p.price).toLocaleString('en-PK')}</Text><View style={{marginTop:5}}><Pill text={p.active?'Active':'Hidden'} tone={p.active?'green':'red'}/></View></View></View>
 <TouchableOpacity onPress={()=>confirmToggle(p)} style={{marginTop:12,padding:10,borderRadius:10,backgroundColor:p.active?'#F8E6E2':'#E5EFE5',alignItems:'center'}}><Text style={{fontWeight:'700',color:p.active?colors.red:colors.green}}>{p.active?'Remove from shop':'Restore product'}</Text></TouchableOpacity></Card>)}
 <Button title="Preview customer storefront" variant="outline" onPress={()=>navigation.navigate('StorefrontPreview')}/>
 </Screen>;
}
