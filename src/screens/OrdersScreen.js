import React from 'react';
import { Text,View } from 'react-native';
import { Screen,Heading,Card,Pill } from '../components/UI';
import { orders } from '../data/sampleData';
import { colors } from '../theme';
export default function OrdersScreen({navigation}) {
 return <Screen><Heading title="Orders" subtitle="Keep track of customer orders and their progress."/>
 {orders.map(o=><Text key={o.id} onPress={()=>navigation.navigate('OrderDetails',{orderId:o.id})}><Card><View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={{fontWeight:'800',color:colors.ink}}>{o.id}</Text><Pill text={o.status} tone={o.status==='Completed'?'green':o.status==='In progress'?'blue':'gold'}/></View><Text style={{color:colors.ink2,marginTop:9,fontWeight:'600'}}>{o.customer}</Text><Text style={{color:colors.muted,fontSize:12,marginTop:4}}>{o.date}</Text><Text style={{color:colors.ink,fontWeight:'800',marginTop:9}}>Rs. {o.total.toLocaleString('en-PK')}   <Text style={{color:colors.gold}}>View details →</Text></Text></Card></Text>)}
 </Screen>;
}