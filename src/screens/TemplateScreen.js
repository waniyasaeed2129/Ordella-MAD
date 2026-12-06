import React,{useState} from 'react';
import { Text,View,Alert } from 'react-native';
import { Screen,Heading,Card,Button } from '../components/UI';
import { colors } from '../theme';
import { useShop } from '../context/ShopContext';
const choices=[['The Classic','A timeless, clean storefront.','🤎'],['The Atelier','A refined editorial look.','✦'],['The Bakery','Warm and welcoming for food businesses.','🥐']];
const fonts=['Playfair Display','Poppins','Lora','Montserrat'];
export default function TemplateScreen({navigation}) {
 const {shop,updateShop}=useShop();
 const [selected,setSelected]=useState('The Classic');
 const [font,setFont]=useState(shop.font||'Playfair Display');
 return <Screen><Heading title="Choose your storefront style" subtitle="Pick a starting point and typography for your customer storefront."/>
 {choices.map(([name,desc,icon])=><Text key={name} onPress={()=>setSelected(name)}><Card style={{borderColor:selected===name?colors.gold:colors.line,borderWidth:selected===name?2:1,backgroundColor:selected===name?'#FFFAF1':colors.white}}><View style={{flexDirection:'row',alignItems:'center',gap:14}}><Text style={{fontSize:30}}>{icon}</Text><View style={{flex:1}}><Text style={{fontSize:16,fontWeight:'800',color:colors.ink}}>{name}</Text><Text style={{color:colors.muted,marginTop:4}}>{desc}</Text></View><Text style={{fontSize:18,color:colors.gold}}>{selected===name?'●':'○'}</Text></View></Card></Text>)}
 <Text style={{fontSize:17,fontWeight:'800',color:colors.ink,marginTop:8,marginBottom:10}}>Storefront font</Text>
 <Card>{fonts.map(f=><Text key={f} onPress={()=>setFont(f)} style={{paddingVertical:12,color:colors.ink,fontWeight:font===f?'800':'500',borderBottomWidth:f===fonts[fonts.length-1]?0:1,borderBottomColor:colors.line}}>{font===f?'●  ':'○  '}{f}{f==='Playfair Display'?'  Aa':''}</Text>)}</Card>
 <Card><Text style={{fontSize:11,color:colors.muted,fontWeight:'700'}}>LIVE STYLE SAMPLE</Text><Text style={{fontSize:25,color:colors.ink,marginTop:9,fontWeight:'800'}}>{shop.name}</Text><Text style={{color:colors.muted,marginTop:5}}>Selected font: {font}</Text><Text style={{color:colors.gold,marginTop:8}}>Freshly made, just for you.</Text></Card>
 <Button title="Save style and preview storefront" onPress={()=>{updateShop({font,template:selected});Alert.alert('Style saved',`${selected} with ${font} selected.`);navigation.navigate('StorefrontPreview');}}/>
 <Button title="Preview customer storefront" variant="outline" onPress={()=>navigation.navigate('StorefrontPreview')}/>
 </Screen>;
}
