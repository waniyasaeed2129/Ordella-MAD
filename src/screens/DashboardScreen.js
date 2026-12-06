import React from 'react';
import { View,Text } from 'react-native';
import { Screen,Card,SectionTitle,Pill } from '../components/UI';
import { colors } from '../theme';
import { orders } from '../data/sampleData';
export default function DashboardScreen({navigation}) {
 const shortcuts=[['🏪','Shop profile','ShopProfile'],['🎨','Templates','Templates'],['📦','Products','Products'],['🧾','Orders','Orders'],['👀','Customer preview','StorefrontPreview'],['⚙️','Settings','Settings']];
 return <Screen>
  <Text style={{color:colors.muted,fontSize:12,fontWeight:'700'}}>SUNDAY, 6 DECEMBER</Text>
  <Text style={{fontSize:27,fontWeight:'800',color:colors.ink,marginTop:6}}>Good afternoon, Waniya.</Text>
  <Text style={{color:colors.muted,marginTop:5,marginBottom:18}}>Here's how your shop is doing.</Text>
  <View style={{flexDirection:'row',gap:10}}>
   {[['Orders','24'],['Revenue','Rs. 18.5k']].map(([a,b])=><Card key={a} style={{flex:1,marginBottom:10}}><Text style={{fontSize:11,color:colors.muted,fontWeight:'700'}}>{a.toUpperCase()}</Text><Text style={{fontSize:22,fontWeight:'800',color:colors.ink,marginTop:8}}>{b}</Text><Text style={{fontSize:11,color:colors.sage,marginTop:5}}>↑ This month</Text></Card>)}
  </View>
  <Card style={{backgroundColor:colors.ink,borderColor:colors.ink}}>
   <Text style={{color:'#D5CABB',fontSize:12,fontWeight:'700'}}>YOUR STOREFRONT</Text>
   <Text style={{fontSize:20,fontWeight:'800',color:colors.white,marginTop:7}}>The Cozy Crumb</Text>
   <Text
     accessibilityRole="link"
     onPress={() => navigation.navigate('StorefrontPreview')}
     style={{color:'#F0D9B7',marginTop:7,textDecorationLine:'underline',fontWeight:'700'}}
   >
     ordella.app/thecozycrumb  ↗
   </Text>
   <Text style={{color:'#D5CABB',fontSize:11,marginTop:4}}>Tap the published link to open the customer-facing storefront</Text>
   <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:15}}><Pill text="Published" tone="green"/><Text onPress={()=>navigation.navigate('ShopProfile')} style={{color:'#F0D9B7',fontWeight:'700'}}>Manage shop →</Text></View>
  </Card>
  <SectionTitle title="Quick access"/>
  <View style={{flexDirection:'row',flexWrap:'wrap',gap:10}}>
   {shortcuts.map(([ico,label,route])=><Text key={route} onPress={()=>navigation.navigate(route)} style={{width:'48%',backgroundColor:colors.white,borderColor:colors.line,borderWidth:1,borderRadius:14,padding:15,color:colors.ink,fontWeight:'700'}}>{ico}  {label}  ›</Text>)}
  </View>
  <SectionTitle title="Recent orders" action="View all" onAction={()=>navigation.navigate('Orders')}/>
  {orders.slice(0,2).map(o=><Card key={o.id}><View style={{flexDirection:'row',justifyContent:'space-between'}}><Text style={{fontWeight:'800',color:colors.ink}}>{o.id}</Text><Pill text={o.status} tone={o.status==='Completed'?'green':'gold'}/></View><Text style={{color:colors.muted,marginTop:7}}>{o.customer} · Rs. {o.total.toLocaleString('en-PK')}</Text></Card>)}
 </Screen>;
}