import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, SafeAreaView, FlatList } from 'react-native';
import { useAppStore } from '../../store/useStore';

export default function TabOne() {
  const [nome, setNome] = useState('');
  const [endereco, setEndereco] = useState('');
  const { stores, addStore, setSelectedStore, selectedStoreId } = useAppStore();

  const handleCadastrar = () => {
    if (nome.trim() && endereco.trim()) {
      addStore(nome, endereco);
      setNome('');
      setEndereco('');
    }
  };

  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.scroll}>
        <View style={s.header}>
          <View style={s.logoBox}><Text style={{fontSize: 30}}>🎨</Text></View>
          <Text style={s.title}>Ateliê Criativo</Text>
          <Text style={s.subtitle}>Cadastro de Lojas</Text>
        </View>

        <View style={s.card}>
          <Text style={s.label}>NOME DA LOJA</Text>
          <TextInput style={s.input} value={nome} onChangeText={setNome} placeholder="Ex: Ateliê da Vila" />
          
          <Text style={s.label}>ENDEREÇO</Text>
          <TextInput style={s.input} value={endereco} onChangeText={setEndereco} placeholder="Rua das Flores, 123" />
          
          <TouchableOpacity style={s.button} onPress={handleCadastrar}>
            <Text style={s.btnText}>CADASTRAR LOJA</Text>
          </TouchableOpacity>
        </View>

        <View style={s.listContainer}>
          <Text style={s.sectionTitle}>Lojas Cadastradas</Text>
          {stores.length === 0 ? (
            <Text style={s.emptyText}>Nenhuma loja encontrada.</Text>
          ) : (
            stores.map((loja: any) => (
              <TouchableOpacity 
                key={loja.id} 
                style={[s.item, selectedStoreId === loja.id && s.selectedItem]} 
                onPress={() => setSelectedStore(loja.id)}
              >
                <Text style={s.itemTitle}>{loja.name}</Text>
                <Text style={s.itemSub}>{loja.address}</Text>
                <Text style={s.productCount}>{loja.products.length} produtos</Text>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F4DA' },
  scroll: { padding: 20, alignItems: 'center' },
  header: { alignItems: 'center', marginBottom: 20 },
  logoBox: { backgroundColor: '#C26928', padding: 15, borderRadius: 15, marginBottom: 10 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#3D4D40' },
  subtitle: { fontSize: 14, color: '#8E9E92' },
  card: { backgroundColor: '#FFF', width: '100%', borderRadius: 20, padding: 20, elevation: 4 },
  label: { fontSize: 10, fontWeight: 'bold', color: '#5E6E62', marginBottom: 5 },
  input: { backgroundColor: '#F9FAFB', borderRadius: 10, padding: 12, marginBottom: 15, borderWidth: 1, borderColor: '#EEE' },
  button: { backgroundColor: '#8B0000', padding: 15, borderRadius: 12, alignItems: 'center' },
  btnText: { color: '#FFF', fontWeight: 'bold' },
  listContainer: { width: '100%', marginTop: 25 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#3D4D40', marginBottom: 10 },
  item: { backgroundColor: '#FFF', padding: 15, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#EEE' },
  selectedItem: { borderColor: '#C26928', borderWidth: 2 },
  itemTitle: { fontWeight: 'bold', fontSize: 16, color: '#333' },
  itemSub: { fontSize: 12, color: '#666' },
  productCount: { fontSize: 11, color: '#C26928', marginTop: 5, fontWeight: 'bold' },
  emptyText: { color: '#8E9E92', textAlign: 'center', marginTop: 10 }
});