// Caesar cipher and run-length encoding
// Character codes and String.fromCharCode in practice.
//
// Run: node 06_strings/05_caesar_cipher.js "Attack at dawn" 3

export function caesar(text, shift) {
  const k = ((shift % 26) + 26) % 26;
  return text.replace(/[a-z]/gi, (ch) => {
    const base = ch <= 'Z' ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + k) % 26) + base);
  });
}

export function rleEncode(s) {
  return s.replace(/(.)\1*/g, (run, ch) => `${run.length}${ch}`);
}

export function rleDecode(s) {
  return s.replace(/(\d+)(\D)/g, (_, n, ch) => ch.repeat(Number(n)));
}

if (import.meta.main) {
  const text = process.argv[2] ?? 'Attack at dawn';
  const shift = Number(process.argv[3] ?? 3);
  const secret = caesar(text, shift);
  console.log('encrypted:', secret);
  console.log('decrypted:', caesar(secret, -shift));
  const packed = rleEncode('aaabccddddd');
  console.log('RLE:', packed, '->', rleDecode(packed));
}
