# 📘 Google Auth Haqiqiy Kalitini (Client ID) Olish Bo'yicha Yo'riqnoma

Google orqali kirish tizimi xatosiz ishlashi uchun quyidagi amallarni bajaring:

### 1-qadam: Google Cloud Console'ga kiring
1. [Google Cloud Console](https://console.cloud.google.com/) saytiga kiring.
2. Yangi loyiha yarating (masalan: `ona-tili-academy`).

### 2-qadam: OAuth Consent Screen sozlash
1. Menu -> **APIs & Services** -> **OAuth consent screen** ga kiring.
2. **User Type**: `External` deb tanlang va `Create` bosing.
3. App name, User support email va Developer contact info'ni kiriting. 
4. **Scopes**: Ijtimoiy tarmoq ma'lumotlarini olish uchun `.../auth/userinfo.email` va `.../auth/userinfo.profile`ni tanlang.

### 3-qadam: Client ID yaratish
1. Menu -> **APIs & Services** -> **Credentials** bo'limiga kiring.
2. `+ Create Credentials` -> **OAuth client ID** tanlang.
3. **Application type**: `Web application` deb tanlang.
4. **Authorized JavaScript origins**:
   - `http://localhost:5500`
   - `http://127.0.0.1:5500`
5. `Create` tugmasini bosing va sizga **Your Client ID** beriladi.

### 4-qadam: Kodga joylash
1. O'sha olingan kalitni (masalan: `12345-6789.apps.googleusercontent.com`) nusxalang.
2. Bizning ilovadagi `frontend/js/config.js` faylini oching.
3. `GOOGLE_CLIENT_ID` qatoriga kalitni qo'ying:
   ```javascript
   GOOGLE_CLIENT_ID: "SIZNING_KALITINGIZ.apps.googleusercontent.com",
   ```

### 5-qadam: Tekshirish
Brauzerni yangilang (Ctrl + F5) va Google tugmasini bosing. Endi xato chiqmaydi! ✨
