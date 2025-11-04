import MobileDashboard from './components/MobileDashboard.jsx';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { useEffect } from 'react';
import { Button, Text, View } from 'react-native';

WebBrowser.maybeCompleteAuthSession();

function LoginScreen({ navigation }) {
  const [request, response, promptAsync] = Google.useAuthRequest({
    expoClientId: '1020932505260-hgct6v1jhmcbv9tl5f6nqf5ck31ostsn.apps.googleusercontent.com',
    androidClientId: '1020932505260-u9eiforlv7pgs3128tgrlg33ug3ls7ti.apps.googleusercontent.com',
    iosClientId: '1020932505260-u9eiforlv7pgs3128tgrlg33ug3ls7ti.apps.googleusercontent.com',
    webClientId: '1020932505260-hgct6v1jhmcbv9tl5f6nqf5ck31ostsn.apps.googleusercontent.com' // opcional
  });

  useEffect(() => {
    if (response?.type === 'success') {
      // token: response.authentication.accessToken ou idToken
      // aqui você pode buscar info do usuário ou apenas navegar
      navigation.replace('Dashboard');
    }
  }, [response]);

  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Button disabled={!request} title="Entrar com Google" onPress={() => promptAsync()} />
    </View>
  );
}

function AboutScreen() {
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center',padding:20}}>
      <Text style={{fontSize:22,fontWeight:'bold'}}>NeuroLink</Text>
      <Text style={{marginTop:15,fontSize:16,textAlign:'center'}}>
        NeuroLink é um aplicativo de gestão e atendimento online para uma clínica de psicologia, integrando agendamento de consultas, cadastro de pacientes, prontuários e recursos de videoconferência,
        com autenticação segura via Google e foco em acessibilidade.
      </Text>
      <Text style={{marginTop:15,fontSize:14,color:'gray',textAlign:'center'}}>
        Versão de testes.
      </Text>
    </View>
  );
}

const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{headerShown:false}}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
        <Stack.Screen name="Dashboard" component={MobileDashboard} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}