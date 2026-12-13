export const APP_DOWNLOADS = {
  googlePlay:
    process.env.NEXT_PUBLIC_ANDROID_PLAY_URL ||
    process.env.NEXT_PUBLIC_PLAY_STORE_URL ||
    "https://play.google.com/store/apps/details?id=com.storler",
  appleStore:
    process.env.NEXT_PUBLIC_IOS_APP_URL ||
    process.env.NEXT_PUBLIC_APP_STORE_URL ||
    "https://apps.apple.com/app/storler",
  apk:
    process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL ||
    process.env.NEXT_PUBLIC_DIRECT_APK_URL ||
    "/downloads/storler.apk",
};
