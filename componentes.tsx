// src/componentes/Cabecalho.tsx
import { View, Text, StyleSheet } from 'react-native';

type CabecalhoProps = {
  titulo: string;        // obrigatória — sem "?"
    subtitulo?: string;    // opcional — o "?" significa que pode ou não vir
    };

    export default function Cabecalho({ titulo, subtitulo }: CabecalhoProps) {
      return (
          <View style={estilos.container}>
                <Text style={estilos.titulo}>{titulo}</Text>

                      {/* O subtítulo SÓ aparece se a prop "subtitulo" foi passada */}
                            {subtitulo && <Text style={estilos.subtitulo}>{subtitulo}</Text>}
                                </View>
                                  );
                                  }

                                  const estilos = StyleSheet.create({
                                    container: {
                                        paddingVertical: 16,
                                            paddingHorizontal: 20,
                                                borderBottomWidth: 1,
                                                    borderBottomColor: '#E0E0E0',
                                                      },
                                                        titulo: {
                                                            fontSize: 24,
                                                                fontWeight: 'bold',
                                                                    color: '#222',
                                                                      },
                                                                        subtitulo: {
                                                                            fontSize: 14,
                                                                                color: '#666',
                                                                                    marginTop: 4,
                                                                                      },
                                                                                      });