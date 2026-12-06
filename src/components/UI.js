import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme';

export function Screen({ children, scroll = true, style }) {
  const { ScrollView } = require('react-native');
  return scroll
    ? <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[styles.screen, style]}>{children}</ScrollView>
    : <View style={[styles.screen, style]}>{children}</View>;
}
export function Brand({ subtitle }) {
  return <View style={styles.brandWrap}><Text style={styles.brand}>ordella<Text style={{color:colors.gold}}>.</Text></Text>{subtitle ? <Text style={styles.brandSub}>{subtitle}</Text> : null}</View>;
}
export function Heading({ title, subtitle }) {
  return <View style={styles.heading}><Text style={styles.title}>{title}</Text>{subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}</View>;
}
export function Button({ title, onPress, variant = 'primary', style }) {
  return <TouchableOpacity activeOpacity={0.82} onPress={onPress} style={[styles.button, variant === 'secondary' && styles.buttonSecondary, variant === 'outline' && styles.buttonOutline, style]}><Text style={[styles.buttonText, variant !== 'primary' && styles.buttonTextAlt]}>{title}</Text></TouchableOpacity>;
}
export function Field({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType, multiline, error, autoCapitalize }) {
  return <View style={styles.fieldWrap}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      value={value} onChangeText={onChangeText} placeholder={placeholder || label}
      placeholderTextColor="#A49B8D" secureTextEntry={secureTextEntry}
      keyboardType={keyboardType || 'default'} multiline={multiline}
      autoCapitalize={autoCapitalize || 'sentences'}
      style={[styles.input, multiline && styles.multiline, error && styles.inputError]}
    />
    {error ? <Text style={styles.error}>{error}</Text> : null}
  </View>;
}
export function Card({ children, style }) { return <View style={[styles.card, style]}>{children}</View>; }
export function SectionTitle({ title, action, onAction }) {
  return <View style={styles.sectionRow}><Text style={styles.sectionTitle}>{title}</Text>{action ? <Text onPress={onAction} style={styles.action}>{action}</Text> : null}</View>;
}
export function Pill({ text, tone = 'gold' }) {
  const bg = tone === 'green' ? '#E5EFE5' : tone === 'blue' ? '#E8EEF5' : tone === 'red' ? '#F8E6E2' : colors.goldSoft;
  const fg = tone === 'green' ? colors.green : tone === 'blue' ? colors.blue : tone === 'red' ? colors.red : '#8C6738';
  return <View style={[styles.pill,{backgroundColor:bg}]}><Text style={{color:fg,fontSize:11,fontWeight:'700'}}>{text}</Text></View>;
}
const styles = StyleSheet.create({
  screen:{padding:20,paddingBottom:36,flexGrow:1},
  brandWrap:{alignItems:'center',marginTop:18,marginBottom:28},
  brand:{fontSize:38,fontWeight:'800',letterSpacing:-2,color:colors.ink},
  brandSub:{fontSize:13,color:colors.muted,marginTop:4},
  heading:{marginBottom:22},
  title:{fontSize:27,fontWeight:'800',color:colors.ink,letterSpacing:-0.6},
  subtitle:{fontSize:14,color:colors.muted,lineHeight:21,marginTop:7},
  button:{backgroundColor:colors.ink,paddingVertical:15,paddingHorizontal:18,borderRadius:14,alignItems:'center',justifyContent:'center',marginTop:10},
  buttonSecondary:{backgroundColor:colors.gold},
  buttonOutline:{backgroundColor:'transparent',borderWidth:1,borderColor:colors.line},
  buttonText:{color:colors.white,fontWeight:'700',fontSize:15},
  buttonTextAlt:{color:colors.ink},
  fieldWrap:{marginBottom:14},
  label:{fontSize:13,fontWeight:'700',color:colors.ink2,marginBottom:7},
  input:{backgroundColor:colors.white,borderColor:colors.line,borderWidth:1,borderRadius:12,paddingHorizontal:14,paddingVertical:13,fontSize:15,color:colors.ink},
  multiline:{minHeight:92,textAlignVertical:'top'},
  inputError:{borderColor:colors.red},
  error:{color:colors.red,fontSize:12,marginTop:5},
  card:{backgroundColor:colors.white,borderRadius:18,borderWidth:1,borderColor:colors.line,padding:16,marginBottom:14},
  sectionRow:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:12,marginBottom:12},
  sectionTitle:{fontSize:17,fontWeight:'800',color:colors.ink},
  action:{fontSize:13,fontWeight:'700',color:colors.gold},
  pill:{paddingHorizontal:10,paddingVertical:6,borderRadius:30,alignSelf:'flex-start'}
});
