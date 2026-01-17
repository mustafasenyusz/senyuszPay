import { Stack } from 'expo-router';
import React from 'react';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Burada 'index' senin giriş sayfan, 
          'two' (veya anasayfa yaptıysan adı her neyse) ikinci sayfan olur.
          Stack kullandığımız için alttaki bar otomatik olarak silinir.
      */}
      <Stack.Screen name="index" options={{ title: 'Giriş Yap' }} />
      <Stack.Screen name="two" options={{ title: 'Harcamalar' }} />
    </Stack>
  );
}