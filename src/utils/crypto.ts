import CryptoJS from "crypto-js";

const KEY = CryptoJS.enc.Base64.parse(
  import.meta.env.PUBLIC_CRYPTO_KEY?.replace("base64:", "") || ""
);

const IV = CryptoJS.enc.Utf8.parse(
  import.meta.env.PUBLIC_CRYPTO_IV || ""
);

/**
 * Encrypt data (Laravel-compatible)
 */
export const encrypt = (data: unknown) => {
  const encrypted = CryptoJS.AES.encrypt(
    JSON.stringify(data),
    KEY,
    {
      iv: IV,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    }
  );

  return encrypted.ciphertext.toString(CryptoJS.enc.Base64);
};

/**
 * Decrypt data (Laravel-compatible)
 */
export const decrypt = (cipher: string) => {
  const cipherParams = CryptoJS.lib.CipherParams.create({
    ciphertext: CryptoJS.enc.Base64.parse(cipher),
  });

  const decrypted = CryptoJS.AES.decrypt(
    cipherParams,
    KEY,
    {
      iv: IV,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    }
  );

  const text = decrypted.toString(CryptoJS.enc.Utf8);

  if (!text) {
    throw new Error("Decrypt failed: empty result");
  }

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};
