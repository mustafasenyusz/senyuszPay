import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Harcama {
  id: number;
  harcamabalik: string;
  harcamamiktar: number;
  kullanici_id: number;
}

const Anasayfa = () => {
  const [veriler, setVeriler] = useState<Harcama[]>([]);
  const [harcamaEkle, setHarcamaEkle] = useState("");
  const [tutarEkle, setTutarEkle] = useState<string>("");
  const [yukleniyor, setYukleniyor] = useState(true);

  const VEricek = async () => {
    try {
      const aktifId = await AsyncStorage.getItem('aktif_id');
      if (aktifId) {
        const istek = await fetch(`http://192.168.0.19:3000/harcamalar/${aktifId}`);
        const backendgelenveri = await istek.json();
        setVeriler(backendgelenveri);
      }
    } catch (error) {
      Alert.alert("Sistem Hatası", "Veriler senkronize edilemedi.");
    } finally {
      setYukleniyor(false);
    }
  };

  const VeriEkle = async () => {
    if (harcamaEkle.trim().length === 0 || tutarEkle.trim().length === 0) {
      Alert.alert("Eksik Bilgi", "Lütfen tüm alanları doldurunuz.");
      return;
    }

    try {
      const aktifId = await AsyncStorage.getItem('aktif_id');
      const gonderilecekVeri = {
        kullanici_id: Number(aktifId),
        harcamaBalik: harcamaEkle,
        harcamaMiktar: Number(tutarEkle)
      };

      const cevap = await fetch('http://192.168.0.19:3000/harcama-ekle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gonderilecekVeri)
      });

      if (cevap.ok) {
        setHarcamaEkle("");
        setTutarEkle("");
        VEricek();
      }
    } catch (error) {
      Alert.alert("Bağlantı Hatası", "İşlem şu an gerçekleştirilemiyor.");
    }
  };

  const VeriSil = async (id: number) => {
    Alert.alert(
      "Silme Onayı",
      "Bu harcamayı silmek istediğine emin misin kanka?",
      [
        { text: "Vazgeç", style: "cancel" },
        { 
          text: "Sil", 
          style: "destructive", 
          onPress: async () => {
            try {
              const cevap = await fetch(`http://192.168.0.19:3000/harcama-sil/${id}`, {
                method: 'DELETE'
              });
              if (cevap.ok) {
                VEricek();
              }
            } catch (error) {
              Alert.alert("Hata", "Silme işlemi başarısız oldu.");
            }
          } 
        }
      ]
    );
  };

  useEffect(() => {
    VEricek();
  }, []);

  const toplamTutar = veriler.reduce((toplam, item) => toplam + Number(item.harcamamiktar), 0);

  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        <View style={s.header}>
          <View>
            <Text style={s.selam}>Harcama Durumu</Text>
            <Text style={s.toplam}>{toplamTutar.toLocaleString('tr-TR')} ₺</Text>
          </View>
        </View>

        <View style={s.eklemeKarti}>
          <Text style={s.kartBaslik}>Yeni İşlem Ekle</Text>
          <TextInput
            style={s.input}
            placeholder="İşlem Açıklaması"
            placeholderTextColor="#94A3B8"
            value={harcamaEkle}
            onChangeText={setHarcamaEkle}
          />
          <TextInput
            style={s.input}
            placeholder="Tutar (₺)"
            placeholderTextColor="#94A3B8"
            value={tutarEkle}
            onChangeText={setTutarEkle}
            keyboardType="numeric"
          />
          <TouchableOpacity style={s.buton} onPress={VeriEkle} activeOpacity={0.8}>
            <Text style={s.butonYazi}>İşlemi Kaydet</Text>
          </TouchableOpacity>
        </View>

        <Text style={s.listeBaslik}>Son İşlemler</Text>

        {yukleniyor ? (
          <ActivityIndicator size="large" color="#0F172A" style={{marginTop: 20}} />
        ) : (
          <View style={s.listeContainer}>
            {veriler.length > 0 ? (
              veriler.map((item) => (
                <View key={item.id} style={s.item}>
                  <View style={s.itemSol}>
                    <View style={s.ikonDaire}>
                      <Text style={{color: '#0F172A', fontWeight: 'bold'}}>₺</Text>
                    </View>
                    <View>
                        <Text style={s.itemBaslik}>{item.harcamabalik}</Text>
                        <Text style={s.itemTutar}>-{item.harcamamiktar} ₺</Text>
                    </View>
                  </View>
                  <TouchableOpacity onPress={() => VeriSil(item.id)} style={s.silButon}>
                    <Text style={s.silButonMetni}>Sil</Text>
                  </TouchableOpacity>
                </View>
              ))
            ) : (
              <View style={s.bosListe}>
                <Text style={s.bosListeMetni}>Henüz bir harcama kaydı bulunmuyor.</Text>
              </View>
            )}
          </View>
        )}
        
        <View style={{height: 40}} />
      </ScrollView>
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { paddingHorizontal: 25, paddingVertical: 25 },
  selam: { fontSize: 14, color: '#64748B', fontWeight: '600' },
  toplam: { fontSize: 36, fontWeight: '800', color: '#0F172A', marginTop: 5 },
  eklemeKarti: { 
    backgroundColor: '#FFFFFF', 
    marginHorizontal: 25, 
    padding: 24, 
    borderRadius: 28, 
    elevation: 6,
    marginBottom: 35
  },
  kartBaslik: { fontSize: 18, fontWeight: '700', color: '#1E293B', marginBottom: 20 },
  input: { 
    backgroundColor: '#F1F5F9', 
    padding: 16, 
    borderRadius: 14, 
    marginBottom: 14, 
    fontSize: 16,
    color: '#1E293B',
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  buton: { 
    backgroundColor: '#0F172A', 
    padding: 18, 
    borderRadius: 14, 
    alignItems: 'center'
  },
  butonYazi: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  listeBaslik: { fontSize: 20, fontWeight: '700', color: '#1E293B', marginHorizontal: 25, marginBottom: 15 },
  listeContainer: { paddingHorizontal: 25 },
  item: { 
    backgroundColor: '#FFFFFF', 
    padding: 18, 
    borderRadius: 20, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9'
  },
  itemSol: { flexDirection: 'row', alignItems: 'center' },
  ikonDaire: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F1F5F9', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  itemBaslik: { fontSize: 16, fontWeight: '600', color: '#334155' },
  itemTutar: { fontSize: 14, fontWeight: '700', color: '#E11D48' },
  silButon: { 
    backgroundColor: '#FEE2E2', 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 8 
  },
  silButonMetni: { color: '#EF4444', fontSize: 12, fontWeight: '700' },
  bosListe: { alignItems: 'center', marginTop: 30 },
  bosListeMetni: { color: '#94A3B8', fontSize: 15 }
});

export default Anasayfa;