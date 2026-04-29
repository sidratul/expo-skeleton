# Expo Skeleton

Skeleton Expo app di root repo untuk eksperimen UI reusable dengan pola `app -> container -> components`.

## Kenapa gluestack untuk skeleton ini

Saya pilih arah `gluestack-ui`, bukan `react-native-paper`, karena kebutuhanmu lebih cocok ke:

- komponen ada di dalam project, bukan library hitam
- katalog komponen lebih luas untuk mobile flow seperti `actionsheet`, `drawer`, `select`, `modal`
- desain lebih mudah dimiliki dan dirombak total

Secara resmi, gluestack v3 memang mendorong model `copy-paste components` dan `developer ownership`, plus CLI untuk Expo (`npx gluestack-ui init`) dan penambahan komponen satu-satu (`npx gluestack-ui add input`) dari dokumentasi resminya.  
Sumber:
- https://gluestack.io/ui/docs/home/getting-started/installation
- https://gluestack.io/ui/docs/home/getting-started/cli
- https://gluestack.io/ui

## Kenapa skeleton ini belum langsung pakai komponen gluestack generated

Karena gluestack v3 paling benar dipasang lewat CLI ke project target. Skeleton ini saya buat dengan:

- `form engine` reusable sudah jadi
- `input wrappers` lokal sudah jadi
- `modal wrapper` lokal sudah jadi
- struktur folder siap untuk diganti ke komponen gluestack generated

Jadi kamu bisa:

1. langsung pakai skeleton ini untuk arsitektur form
2. jalankan gluestack CLI di folder ini
3. ganti isi `components/primitives` ke komponen gluestack hasil generate

## Struktur

- `app`
  Route tipis. Hanya panggil container.
  Group yang dipakai sekarang:
  - `(public)` untuk page sebelum login
  - `(app)` untuk page sesudah login
  - `(app)/(tabs)` untuk page yang punya menu/tab
  - `(app)` langsung untuk detail page tanpa menu
- `containers`
  Orchestration per feature/page.
- schema form disimpan di dalam folder container page masing-masing kalau memang masih scope lokal.
  Contoh: `containers/login/login.container.tsx`, `login.form.tsx`, `login.schema.ts`.
- `components/dynamic-form`
  Form engine generik.
- `components/inputs`
  Field wrapper yang import dari `primitives`.
- `components/primitives`
  Adapter ke UI library.
- `providers`
  App-level providers.
- `theme`
  Default theme, merge helper, dan mapper payload API.
- `services`
  Pisahkan transport `rest` dan `graphql`, lalu bungkus di service domain seperti `auth.service.ts`.

## Jalankan

```bash
cd expo-skeleton
npm install
npm run start
```

## Inisialisasi gluestack

```bash
cd expo-skeleton
npm run ui:init
npm run ui:add:base
npm run ui:add:overlay
```

Komponen gluestack yang paling relevan untuk skeleton ini:

- `input`
- `textarea`
- `button`
- `form-control`
- `select`
- `modal`
- `actionsheet`

## Arah arsitektur

- `dynamic-form` tidak tahu UI library apa yang dipakai
- `primitives` adalah adapter layer
- route selalu memanggil `containers`
- feature folder mengikuti atomic pattern
- group route membedakan akses dan shell navigasi
- container tidak bicara langsung ke REST/GraphQL client
- container panggil service domain, misalnya `authService`
- kalau nanti pindah full ke gluestack, perubahan terbesar hanya di `primitives`

## Dynamic Theme

Default theme tetap lokal. API hanya mengirim partial override.

File penting:
- `theme/default-theme.ts`
- `theme/theme.types.ts`
- `theme/theme.utils.ts`
- `providers/AppProvider.tsx`

Pattern-nya:
1. app start pakai default theme
2. provider panggil loader async
3. payload API di-map ke `ThemeOverrides`
4. hasilnya di-merge ke default theme

Contoh bentuk payload dari GraphQL:

```ts
type ThemeConfigPayload = {
  primaryColor?: string | null;
  backgroundColor?: string | null;
  surfaceColor?: string | null;
  textColor?: string | null;
  textMutedColor?: string | null;
  dangerColor?: string | null;
};
```

Contoh pakai di provider:

```tsx
import { AppProvider } from '@/providers/AppProvider';

async function loadThemeConfig() {
  const response = await client.query({
    query: GET_THEME_CONFIG,
  });

  return response.data?.themeConfig ?? null;
}

export default function RootLayout() {
  return (
    <AppProvider loadThemeConfig={loadThemeConfig}>
      <Stack screenOptions={{ headerShown: false }} />
    </AppProvider>
  );
}
```

Jadi saat nanti pindah ke GraphQL:
- jangan fetch theme di komponen
- fetch di provider
- komponen tetap hanya pakai `useAppTheme()`
