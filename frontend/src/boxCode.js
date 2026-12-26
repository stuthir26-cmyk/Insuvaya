// The QR holds a link such as https://site/b/ABCD2345. This gives ABCD2345,
// or null when the text is not one of our codes. See LETTERS in make_qr.py.
export function boxCode(text) {
  const found = text.trim().toUpperCase().match(/(?:^|\/B\/)([A-HJKMNP-Z2-9]{8})\/?$/);
  return found ? found[1] : null;
}
