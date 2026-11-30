import { Platform } from "react-native";

/**
 * Apple 3.1.1: işletme hesabı açma (kayıt + işletme kurulumu) iOS uygulamasında YOK.
 * Android ve web'de aynen duruyor. iOS'ta kayda yönlendiren metin ya da bağlantı da gösterilmez.
 */
export const CAN_REGISTER = Platform.OS !== "ios";
