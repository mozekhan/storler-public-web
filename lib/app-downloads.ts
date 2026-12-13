
export const APP_DOWNLOADS = {
  googlePlay:
    process.env.NEXT_PUBLIC_ANDROID_PLAY_URL ||
    "https://play.google.com/store/apps/details?id=com.storler",
  appleStore:
    process.env.NEXT_PUBLIC_IOS_APP_URL ||
    "https://apps.apple.com/app/storler",
  apk: process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL || "https://expo.dev/artifacts/eas/X8qonlhBs49ezlibVB0FRWGlTwFuhOZ7r4tHI0O56lU.apk",
};
