import React, { useState } from 'react';
import { Text, Alert } from 'react-native';
import { Screen, Heading, Field, Button } from '../components/UI';
import { colors } from '../theme';
export default function LoginScreen({ navigation }) {
  const [email,setEmail]=useState('owner@ordella.demo');
  const [password,setPassword]=useState('Password123');
  const [errors,setErrors]=useState({});
  const submit=()=>{
    const e={};
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email='Enter a valid email address.';
    if(password.length<8) e.password='Password must be at least 8 characters.';
    setErrors(e);
    if(!Object.keys(e).length) navigation.replace('Dashboard');
  };
  return <Screen>
    <Heading title="Welcome back" subtitle="Sign in to continue managing your shop." />
    <Field label="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" error={errors.email}/>
    <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry error={errors.password}/>
    <Text onPress={()=>navigation.navigate('ForgotPassword')} style={{textAlign:'right',color:colors.gold,fontWeight:'700',marginBottom:14}}>Forgot password?</Text>
    <Button title="Sign in" onPress={submit}/>
    <Text style={{textAlign:'center',color:colors.muted,marginTop:22}}>New to Ordella? <Text onPress={()=>navigation.navigate('Signup')} style={{color:colors.gold,fontWeight:'800'}}>Create an account</Text></Text>
    <Text style={{fontSize:12,color:colors.muted,textAlign:'center',marginTop:24}}>Demo credentials are prefilled. No real account or server is used.</Text>
  </Screen>;
}