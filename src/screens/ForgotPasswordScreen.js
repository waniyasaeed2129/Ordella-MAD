import React,{useState} from 'react';
import { Alert } from 'react-native';
import { Screen,Heading,Field,Button } from '../components/UI';
export default function ForgotPasswordScreen({navigation}) {
 const [email,setEmail]=useState(''); const [error,setError]=useState('');
 const submit=()=>{if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())){setError('Enter a valid email address.');return;}setError('');Alert.alert('Demo only','In the full app, a password reset link would be sent.');};
 return <Screen><Heading title="Forgot your password?" subtitle="Enter the email address associated with your shop account."/><Field label="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" error={error}/><Button title="Continue" onPress={submit}/><Button title="Back to login" variant="outline" onPress={()=>navigation.goBack()}/></Screen>;
}