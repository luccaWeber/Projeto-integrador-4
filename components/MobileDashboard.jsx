import React from "react";
import { View, Text, ScrollView } from "react-native";

export default function MobileDashboard() {
  return (
    <ScrollView contentContainerStyle={{flexGrow:1, padding:20}}>
      <View style={{alignItems:'center', marginBottom:20}}>
        <Text style={{fontSize:24, fontWeight:'bold'}}>Dashboard (Mobile)</Text>
      </View>

      <View style={{backgroundColor:'#fff', padding:16, borderRadius:8, marginBottom:12}}>
        <Text style={{fontSize:16, fontWeight:'600'}}>Próximos compromissos</Text>
        <Text style={{marginTop:8}}>Nenhum compromisso carregado (placeholder)</Text>
      </View>

      <View style={{backgroundColor:'#fff', padding:16, borderRadius:8, marginBottom:12}}>
        <Text style={{fontSize:16, fontWeight:'600'}}>Pacientes recentes</Text>
        <Text style={{marginTop:8}}>Nenhum paciente carregado (placeholder)</Text>
      </View>

      <View style={{alignItems:'center', marginTop:30}}>
        <Text style={{color:'#666'}}>Substitua este componente por sua tela Dashboard web convertida para React Native</Text>
      </View>
    </ScrollView>
  );
}
