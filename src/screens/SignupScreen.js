import React, { useState } from 'react';
import { Text } from 'react-native';
import { Screen, Heading, Field, Button } from '../components/UI';
import { colors } from '../theme';
export default function SignupScreen({ navigation }) {
  const [name,setName]=useState(''); const [email,setEmail]=useState('');
  const [password,setPassword]=useState(''); const [confirm,setConfirm]=useState('');
  const [errors,setErrors]=useState({});
  const submit=()=>{
    const e={};
    if(name.trim().length<2)e.name='Please enter your full name.';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))e.email='Enter a valid email address.';
    if(password.length<8)e.password='Use at least 8 characters.';
    else if(!/[A-Z]/.test(password)||!/[0-9]/.test(password))e.password='Include at least one uppercase letter and one number.';
    if(confirm!==password)e.confirm='Passwords do not match.';
    setErrors(e); if(!Object.keys(e).length)navigation.replace('ShopProfile',{newAccount:true});
  };
  return <Screen>
    <Heading title="Create your account" subtitle="Start building your own little corner of the internet."/>
    <Field label="Full name" value={name} onChangeText={setName} error={errors.name}/>
    <Field label="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" error={errors.email}/>
    <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry error={errors.password}/>
    <Field label="Confirm password" value={confirm} onChangeText={setConfirm} secureTextEntry error={errors.confirm}/>
    <Text style={{fontSize:12,color:colors.muted,marginBottom:8}}>Password: 8+ characters, one uppercase letter and one number.</Text>
    <Button title="Create account" onPress={submit}/>
    <Text style={{textAlign:'center',color:colors.muted,marginTop:20}}>Already registered? <Text onPress={()=>navigation.navigate('Login')} style={{color:colors.gold,fontWeight:'800'}}>Sign in</Text></Text>
  </Screen>;
}