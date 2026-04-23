// App.tsx
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import TelaTopicos from './src/telas/TelaTopicos';

export default function App() {
  return (
      <View style={estilos.container}>
            <TelaTopicos />
                  <StatusBar style="auto" />
                      </View>
                        );
                        }

                        const estilos = StyleSheet.create({
                          container: {
                              flex: 1,
                                  backgroundColor: '#fff',
                                    },
                                    });
import InicioMap from './src/telas/InicioMap';
// na View: <InicioMap />
import InicioLoginPress from './src/telas/InicioLoginPress';
// na View: <InicioLoginPress />
// src/telas/TelaTopicos.tsx
{/* ternário — dois resultados possíveis */}
{materias.length === 0 ? (
  <Text>Nenhuma matéria cadastrada.</Text>
  ) : (
    materias.map(...)
    )}