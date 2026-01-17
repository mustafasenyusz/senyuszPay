import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const GirisYap = () => {
  const [kullaniciAdi, setKullaniciAdi] = useState("");
  const [sifre, setSifre] = useState("");

  const KontrolEt = async () => {
    if (!kullaniciAdi || !sifre) {
      Alert.alert("Hata", "Lütfen tüm alanları doldur kanka!");
      return;
    }

    try {
      const istekat = await fetch('http://192.168.0.19:3000/kullanicilar');
      const gelenveri = await istekat.json();
      
      const kullaniciVarmi = gelenveri.find((kisi: { id: number; kullanici_adi: string; sifre: string; }) =>
        kisi.kullanici_adi === kullaniciAdi && kisi.sifre === sifre
      );

      if (kullaniciVarmi) {
        await AsyncStorage.setItem('aktif_id', kullaniciVarmi.id.toString());
        router.push("/anasayfa");
      } else {
        Alert.alert("Hata", "Kullanıcı adı veya şifre yanlış kanka!");
      }
    } catch (error) {
      Alert.alert("Hata", "Sunucuya bağlanılamadı. Backend açık mı?");
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          <View style={styles.headerContainer}>
            <View style={styles.logoDaire}>
              <Text style={styles.logoEmoji}>💳</Text>
            </View>
            <Text style={styles.anaBaslik}>Senyuz Pay</Text>
            <Text style={styles.altBaslik}>Cüzdanını yönetmeye başla</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.inputEtiketi}>Kullanıcı Adı</Text>
            <TextInput
              style={styles.input}
              placeholder='Kullanıcı Adı'
              placeholderTextColor="#94a3b8"
              value={kullaniciAdi}
              onChangeText={setKullaniciAdi}
              autoCapitalize="none"
            />

            <Text style={styles.inputEtiketi}>Şifre</Text>
            <TextInput
              style={styles.input}
              placeholder='Şifre'
              placeholderTextColor="#94a3b8"
              secureTextEntry={true}
              value={sifre}
              onChangeText={setSifre}
            />

            <TouchableOpacity 
              style={styles.buton} 
              onPress={KontrolEt}
              activeOpacity={0.8}
            >
              <Text style={styles.butonMetni}>Giriş Yap</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.kayitYonlendir} 
              onPress={() => router.push("/kayitol")}
            >
              <Text style={styles.kayitMetni}>Hesabın yok mu? <Text style={styles.kayitVurgu}>Kayıt Ol</Text></Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f8fafc' },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  headerContainer: { alignItems: 'center', marginBottom: 40 },
  logoDaire: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: '#ffffff',
    justifyContent: 'center', alignItems: 'center', elevation: 4,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1, shadowRadius: 8, marginBottom: 16,
  },
  logoEmoji: { fontSize: 40 },
  anaBaslik: { fontSize: 28, fontWeight: '800', color: '#1e293b' },
  altBaslik: { fontSize: 14, color: '#64748b', marginTop: 4 },
  card: {
    backgroundColor: '#ffffff', borderRadius: 24, padding: 24, elevation: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05, shadowRadius: 15,
  },
  inputEtiketi: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 8 },
  input: {
    backgroundColor: '#f1f5f9', borderRadius: 12, paddingHorizontal: 16,
    paddingVertical: 14, fontSize: 16, color: '#1e293b', marginBottom: 20,
    borderWidth: 1, borderColor: '#e2e8f0',
  },
  buton: {
    backgroundColor: '#2563eb', borderRadius: 12, paddingVertical: 16,
    alignItems: 'center', marginTop: 8, elevation: 4,
    shadowColor: '#2563eb', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8,
  },
  butonMetni: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  kayitYonlendir: { marginTop: 20, alignItems: 'center' },
  kayitMetni: { color: '#64748b', fontSize: 14 },
  kayitVurgu: { color: '#2563eb', fontWeight: 'bold' }
});

export default GirisYap;