import { router } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const KayitSayfasi = () => {
    const [kullaniciAdi, setKullaniciAdi] = useState("")
    const [sifre, setSifre] = useState("")

    const KayitOl = async () => {
    if (kullaniciAdi.length === 0 || sifre.length === 0) {
        Alert.alert("Uyarı", "Lütfen tüm alanları doldur!");
        return;
    }

    try {
        const cevap = await fetch('http://192.168.0.19:3000/kayit-ol', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                kullanici_adi: kullaniciAdi,
                sifre: sifre
            }),
        });

        const sonuc = await cevap.json();

        if (cevap.ok) {
            Alert.alert("Başarılı", "Hesabın oluşturuldu! Giriş yapabilirsin.");
            router.push("/"); 
        } else {
            Alert.alert("Hata", sonuc.hata || "Kayıt olunamadı.");
        }
    } catch (error) {
        console.log("Bağlantı Hatası:", error);
        Alert.alert("Hata", "Sunucuya bağlanılamadı.");
    }
};

    return (
        <SafeAreaView style={s.safeArea}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={s.scrollContent}>
                    
                    {/* Başlık Alanı */}
                    <View style={s.headerContainer}>
                        <Text style={s.anaBaslik}>Yeni Hesap</Text>
                        <Text style={s.altBaslik}>Senyuz Pay dünyasına katıl</Text>
                    </View>

                    {/* Form Kartı */}
                    <View style={s.card}>
                        <Text style={s.label}>Kullanıcı Adı</Text>
                        <TextInput
                            style={s.input}
                            placeholder="Kullanıcı Adı"
                            placeholderTextColor="#94a3b8"
                            onChangeText={setKullaniciAdi}
                            autoCapitalize="none"
                        />

                        <Text style={s.label}>Şifre</Text>
                        <TextInput
                            style={s.input}
                            placeholder="Şifre"
                            placeholderTextColor="#94a3b8"
                            secureTextEntry
                            onChangeText={setSifre}
                        />

                        <TouchableOpacity style={s.buton} onPress={KayitOl} activeOpacity={0.8}>
                            <Text style={s.butonMetni}>Kayıt Ol</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={s.vazgec} onPress={() => router.back()}>
                            <Text style={s.vazgecMetni}>Vazgeç</Text>
                        </TouchableOpacity>
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const s = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#f8fafc' },
    scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 24 },
    headerContainer: { alignItems: 'center', marginBottom: 40 },
    anaBaslik: { fontSize: 32, fontWeight: '800', color: '#1e293b' },
    altBaslik: { fontSize: 16, color: '#64748b', marginTop: 8 },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 24,
        padding: 24,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
    },
    label: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 8, marginLeft: 4 },
    input: {
        backgroundColor: '#f1f5f9',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        color: '#1e293b',
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    buton: {
        backgroundColor: '#10b981', // Kayıt için yeşil tonu daha tatlı olur kanka
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 10,
    },
    butonMetni: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
    vazgec: { marginTop: 15, alignItems: 'center' },
    vazgecMetni: { color: '#94a3b8', fontSize: 14, fontWeight: '500' }
});

export default KayitSayfasi;