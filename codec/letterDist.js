import tldDist from "./dists/tldDist.js"
import pathDist from "./dists/pathDist.js";
import domainDist from "./dists/domainDist.js";
let dists = {"domainDist": domainDist, "pathDist": pathDist, "tldDist": tldDist}

function reverseDist(dist) {
    return Object.fromEntries(
        Object.entries(dist).map( ([char,code]) => [code, char])
    )
}

function decode(bin, dist) {
    let result = '';
    let current = '';

    for (const bit of bin) {
        current += bit;
        if (reverseDist(dist)[current] !== undefined) {
            result += reverseDist(dist)[current];
            current = '';
        }
    }
  return result;
}

function encode(inp, dist) {
    return [...inp]
        .map(char => {
            return dist[char];
        })
    .join('');
}

export default {dists, decode, encode}