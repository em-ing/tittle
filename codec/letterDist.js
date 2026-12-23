let dist = {
   '0': '010101101' ,   '1': '01010100' ,
   '2': '00000100' ,    '3': '010101010' ,
   '4': '010101011' ,   '5': '0101011101' ,
   '6': '0101011100' ,  '7': '0101011000' ,
   '8': '000001010' ,   '9': '0101011001' ,
   z: '0000000' ,       j: '0000001' ,
   '.': '000001011' ,   x: '0000011' ,
   '-': '000010' ,      v: '000011' ,
   l: '0001' ,          e: '001' ,
   g: '01000' ,         p: '01001' ,
   w: '010100' ,        q: '010101111' ,
   h: '01011' ,         k: '011000' ,
   f: '011001' ,        u: '01101' ,
   m: '01110' ,         d: '01111' ,
   t: '1000' ,          n: '1001' ,
   r: '1010' ,          s: '1011' ,
   o: '1100' ,          i: '1101' ,
   y: '111000' ,        b: '111001' ,
   c: '11101' ,         a: '11110' ,
   '/': '11111'
};

const reverseDist = Object.fromEntries(
  Object.entries(dist).map(([char, code]) => [code, char])
);


function decode(bin) {
    let result = '';
    let current = '';

    for (const bit of bin) {
        current += bit;
        if (reverseDist[current] !== undefined) {
            result += reverseDist[current];
            current = '';
        }
    }
  return result;
}

function encode(inp) {
    return [...inp]
        .map(char => {
            return dist[char];
        })
    .join('');
}

export default {dist, decode, encode}