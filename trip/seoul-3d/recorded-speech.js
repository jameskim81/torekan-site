// Authored game amounts vary with the trip. Read them using prepared Marin clips.
const digits = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
function sino4(value) {
  let text = '';
  for (const [unit, name] of [[1000, '천'], [100, '백'], [10, '십'], [1, '']]) {
    const digit = Math.floor(value / unit) % 10;
    if (digit) text += (digit === 1 && unit > 1 ? '' : digits[digit]) + name;
  }
  return text;
}
export function amountParts(value) {
  if (!Number.isSafeInteger(value) || value < 0 || value >= 100000000) return [];
  if (!value) return ['영'];
  const man = Math.floor(value / 10000), rest = value % 10000;
  const parts = man ? [man === 1 ? '만' : sino4(man) + '만'] : [];
  if (rest) parts.push(sino4(rest));
  return parts;
}
export const amountFragments = ['잔액은', '원입니다.', '다 왔습니다.', '요금', '원에 통행료 육천육백 원 해서'];
export function tripSpeechParts(text) {
  let match = /^잔액은 ([\d,]+)원입니다$/.exec(text);
  if (match) return ['잔액은', ...amountParts(Number(match[1].replaceAll(',', ''))), '원입니다.'];
  match = /^다 왔습니다\. 요금 (\d+)원에 통행료 6,600원 해서 ([\d,]+)원입니다\.$/.exec(text);
  if (match) return ['다 왔습니다.', '요금', ...amountParts(Number(match[1])), '원에 통행료 육천육백 원 해서', ...amountParts(Number(match[2].replaceAll(',', ''))), '원입니다.'];
  return [text];
}
// All possible 50-won balance remainders and 100-won taxi meter remainders.
export function tripAmountTexts() {
  const texts = new Set(amountFragments);
  for (let value = 0; value < 10000; value += 50) for (const text of amountParts(value)) texts.add(text);
  // Exchange and repeated charging remain within the game's available cash.
  for (let value = 10000; value < 1000000; value += 10000) for (const text of amountParts(value)) texts.add(text);
  return [...texts];
}
