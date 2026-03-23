import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  
  const [nome, setNome] = useState('');

  const minhaLista = [
  {id: 1, nome: 'João'},
  {id: 2, nome: 'Maria'},
  {id: 3, nome: 'Pedro'}
  ]

}

  
return (
    <View style={styles.container}>
    
    <Text>Meus contatos</Text>

    <TextInput
      placeholder='Digite seu nome'
      value={nome}
      onChangeText={setNome}
    />

    <flatList
    data={minhaLista}
    keyExtractor={item => item.id.toString()}
    renderItem={({ item, index }) => <Text>{item.nome}</Text>}
    />
    
    </View>
  );

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
