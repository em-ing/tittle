const SEPERATORCHAR = "."
const BASE87_CHARS =
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&()*+-;<=>?@^_`{|}~'\"";

const LOOKUP = new Map([...BASE87_CHARS].map((c, i) => [c, BigInt(i)]));

function encode(binary) {
  if (!/^[01]*$/.test(binary)) throw new Error("Invalid binary");

  let value = BigInt("0b1" + binary);
  let result = "";

  while (value > 0n) {
    result = BASE87_CHARS[Number(value % 87n)] + result;
    value /= 87n;
  }

  return result;
}

function decode(encoded) {
  // encode() never produces an empty string or a leading zero digit
  if (encoded === "" || encoded[0] === BASE87_CHARS[0]) {
    throw new Error("Invalid Base87 string");
  }

  let value = 0n;

  for (const char of encoded) {
    const digit = LOOKUP.get(char);
    if (digit === undefined) throw new Error("Invalid character");
    value = value * 87n + digit;
  }

  return value.toString(2).slice(1); // remove the leading 1
}

export default { encode, decode, SEPERATORCHAR };