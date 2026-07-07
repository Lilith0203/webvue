/**
 * 用户名为手机号时，中间四位显示为 ****
 * 例：13812345678 → 138****5678；+8613812345678 → +86138****5678
 */
export function maskPhoneUsername(name) {
  if (name == null || name === '') return name
  const raw = String(name).trim()
  const digitsOnly = raw.replace(/\D/g, '')

  let phone = null
  let prefix = ''

  if (digitsOnly.length === 11 && /^1[3-9]\d{9}$/.test(digitsOnly)) {
    phone = digitsOnly
  } else if (
    digitsOnly.length === 13 &&
    digitsOnly.startsWith('86') &&
    /^1[3-9]\d{9}$/.test(digitsOnly.slice(2))
  ) {
    phone = digitsOnly.slice(2)
    prefix = raw.startsWith('+') ? '+86' : '86'
  }

  if (!phone) return raw

  const masked = `${phone.slice(0, 3)}****${phone.slice(7)}`
  return prefix ? `${prefix}${masked}` : masked
}
