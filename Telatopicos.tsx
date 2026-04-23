// src/telas/TelaTopicos.tsx
import { ScrollView, StyleSheet } from 'react-native';

import Cabecalho from '../componentes/Cabecalho';
import CartaoTopico from '../componentes/CartaoTopico';

// Array local com pelo menos 4 tópicos
const topicos = [
  { nome: 'Álgebra Linear', materiaVinculada: 'Matemática', concluido: true },
    { nome: 'Cálculo Diferencial', materiaVinculada: 'Matemática', concluido: false },
      { nome: 'Interpretação de Texto', materiaVinculada: 'Português', concluido: true },
        { nome: 'Redação', materiaVinculada: 'Português', concluido: false },
          { nome: 'Componentes e Props', materiaVinculada: 'Programação', concluido: true },
          ];

          export default function TelaTopicos() {
            return (
                <ScrollView contentContainerStyle={estilos.container}>

                      {/* Cabecalho com título e subtítulo */}
                            <Cabecalho titulo="Tópicos" subtitulo="Matemática e Português" />

                                  {/* .map() percorre o array e cria um CartaoTopico para cada item */}
                                        {topicos.map((topico) => (
                                                <CartaoTopico
                                                          key={topico.nome}
                                                                    nome={topico.nome}
                                                                              materiaVinculada={topico.materiaVinculada}
                                                                                        concluido={topico.concluido}
                                                                                                />
                                                                                                      ))}

                                                                                                          </ScrollView>
                                                                                                            );
                                                                                                            }

                                                                                                            const estilos = StyleSheet.create({
                                                                                                              container: {
                                                                                                                  flexGrow: 1,
                                                                                                                      backgroundColor: '#fff',
                                                                                                                          paddingHorizontal: 24,
                                                                                                                              paddingVertical: 40,
                                                                                                                                },
                                                                                                                                });