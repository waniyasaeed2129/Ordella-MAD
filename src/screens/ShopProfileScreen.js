import React, { useState } from 'react';
import { Alert, Image, Text, View, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Screen, Heading, Field, Button, Card } from '../components/UI';
import { colors } from '../theme';
import { useShop } from '../context/ShopContext';

export default function ShopProfileScreen({ navigation }) {
  const { shop, updateShop } = useShop();
  const [name, setName] = useState(shop.name);
  const [category, setCategory] = useState(shop.category);
  const [description, setDescription] = useState(shop.description);
  const [contact, setContact] = useState(shop.contact);
  const [error, setError] = useState('');

  const chooseImage = async (field) => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission required', 'Allow Ordella to access your photos to select a shop image.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: field === 'banner' ? [16, 7] : [1, 1], quality: 0.85 });
    if (!result.canceled && result.assets?.[0]?.uri) updateShop({ [field]: result.assets[0].uri });
  };
  const save = () => {
    if (name.trim().length < 3) return setError('Shop name must contain at least 3 characters.');
    if (contact.replace(/\D/g, '').length < 10) return setError('Enter a valid contact number.');
    setError(''); updateShop({ name: name.trim(), category, description, contact });
    Alert.alert('Shop details saved', 'Your changes are saved locally for this demo.');
    navigation.navigate('Templates');
  };
  return <Screen>
    <Heading title="Tell us about your shop" subtitle="Add your brand details and images customers will see." />
    <Card>
      <Text style={{fontWeight:'800', color:colors.ink, marginBottom:10}}>Shop display picture / logo</Text>
      <TouchableOpacity onPress={() => chooseImage('logo')} style={{alignSelf:'flex-start', width:100, height:100, borderRadius:20, backgroundColor:colors.goldSoft, alignItems:'center', justifyContent:'center', overflow:'hidden'}}>
        {shop.logo ? <Image source={{uri:shop.logo}} style={{width:100,height:100}} /> : <Text style={{fontSize:30}}>＋</Text>}
      </TouchableOpacity>
      <Text style={{fontSize:12,color:colors.muted,marginTop:8}}>Tap to choose a logo or display picture.</Text>
    </Card>
    <Card>
      <Text style={{fontWeight:'800', color:colors.ink, marginBottom:10}}>Shop banner</Text>
      <TouchableOpacity onPress={() => chooseImage('banner')} style={{height:125,borderRadius:14,backgroundColor:colors.goldSoft,alignItems:'center',justifyContent:'center',overflow:'hidden'}}>
        {shop.banner ? <Image source={{uri:shop.banner}} style={{width:'100%',height:'100%'}} resizeMode="cover" /> : <Text style={{color:colors.ink,fontWeight:'700'}}>＋  Add shop banner</Text>}
      </TouchableOpacity>
    </Card>
    <Field label="Shop name" value={name} onChangeText={setName}/>
    <Field label="Business category" value={category} onChangeText={setCategory}/>
    <Field label="Shop description" value={description} onChangeText={setDescription} multiline/>
    <Field label="Contact number" value={contact} onChangeText={setContact} keyboardType="phone-pad" error={error}/>
    <Button title="Save and choose a template" onPress={save}/>
    <Button title="Preview customer storefront" variant="outline" onPress={() => navigation.navigate('StorefrontPreview')}/>
  </Screen>;
}
