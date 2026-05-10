import CryptoJS from 'crypto-js'

const SECRET = process.env.ENCRYPTION_KEY || 'ghostproof-default-key-2024'

export function encrypt(text: string): string {
  return CryptoJS.AES.encrypt(text, SECRET).toString()
}

export function decrypt(ciphertext: string): string {
  const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET)
  return bytes.toString(CryptoJS.enc.Utf8)
}

export function maskKey(key: string): string {
  if (!key || key.length < 8) return '••••••••'
  return '••••••••' + key.slice(-4)
}
