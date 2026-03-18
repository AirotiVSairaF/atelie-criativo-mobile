import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { useAppStore } from '../../store/useStore';

export default function TabTwo() {
  const { selectedStoreId, stores, addProduct } = useAppStore();
  const [prod, setProd] = useState('');
  const [cat, setCat] = useState('');
  const [preco, setPreco] = useState('');

  const lojaAtual = stores.find(s => s.id === selectedStoreId);

  const handleAddProduct = () => {
    if (selectedStoreId && prod && cat && preco) {
      addProduct(selectedStoreId, { name: prod, category: cat, price: preco });
      setProd(''); setCat(''); setPreco('');
    }
  };

  if (!selectedStoreId) {
    return (
      <View style={[s.container, {justifyContent: 'center', alignItems: 'center', padding: 40}]}>
        <Text style={{fontSize: 40, marginBottom: 20}}>🏬</Text>
        <Text style={{color: '#5E6E62', textAlign: 'center', fontWeight: 'bold'}}>
          NENHUMA LOJA SELECIONADA
        </Text>
        <Text style={{color: '#8E9E92', textAlign: 'center', marginTop: 10}}>
          Por favor, volte na primeira aba e clique em uma loja cadastrada para selecioná-la.
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.scroll}>
        <View style={s.header}>
          <Text style={s.title}>Produtos da Loja:</Text>
          <Text style={s.storeName}>{lojaAtual?.name}</Text>
        </View>

        <View style={s.card}>
          <Text style={s.label}>NOME DO PRODUTO</Text>
          <TextInput style={s.input} value={prod} onChangeText={setProd} placeholder="Ex: Vaso de Cerâmica" />
          
          <Text style={s.label}>CATEGORIA</Text>
          <TextInput style={s.input} value={cat} onChangeText={setCat} placeholder="Ex: Decoração" />
          
          <Text style={s.label}>PREÇO</Text>
          <TextInput style={s.input} value={preco} onChangeText={setPreco} placeholder="R$ 0,00" keyboardType="numeric" />
          
          <TouchableOpacity style={s.button} onPress={handleAddProduct}>
            <Text style={s.btnText}>ADICIONAR PRODUTO</Text>
          </TouchableOpacity>
        </View>

        <View style={{width: '100%', marginTop: 25}}>
          <Text style={s.sectionTitle}>Produtos no Inventário</Text>
          {lojaAtual?.products.length === 0 ? (
            <Text style={s.emptyText}>Nenhum produto nesta loja.</Text>
          ) : (
            lojaAtual?.products.map(p => (
              <View key={p.id} style={s.item}>
                <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                  <Text style={s.itemTitle}>{p.name}</Text>
                  <Text style={s.priceTag}>R$ {p.price}</Text>
                </View>
                <Text style={s.itemSub}>{p.category}</Text>
              </View>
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
  header: { alignItems: 'center', marginBottom: 20, marginTop: 10 },
  title: { fontSize: 16, color: '#8E9E92' },
  storeName: { fontSize: 24, fontWeight: 'bold', color: '#3D4D40' },
  card: { backgroundColor: '#FFF', width: '100%', borderRadius: 20, padding: 20, elevation: 4 },
  label: { fontSize: 10, fontWeight: 'bold', color: '#5E6E62', marginBottom: 5 },
  input: { backgroundColor: '#F9FAFB', borderRadius: 10, padding: 12, marginBottom: 15, borderWidth: 1, borderColor: '#EEE' },
  button: { backgroundColor: '#8B0000', padding: 15, borderRadius: 12, alignItems: 'center' },
  btnText: { color: '#FFF', fontWeight: 'bold' },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#3D4D40', marginBottom: 10 },
  item: { backgroundColor: '#FFF', padding: 15, borderRadius: 12, marginBottom: 10, borderLeftWidth: 5, borderLeftColor: '#C26928' },
  itemTitle: { fontWeight: 'bold', fontSize: 16, color: '#333' },
  priceTag: { color: '#8B0000', fontWeight: 'bold' },
  itemSub: { fontSize: 12, color: '#666' },
  emptyText: { color: '#8E9E92', textAlign: 'center', marginTop: 10 }
});
