import b87 from "./codec/b87.js"
import letterDist from "./codec/letterDist.js"
// not using this yet
function toBin(x) {
    return (x >>> 0).toString(2);
}

function fromBin(y) {
    return (parseInt(y, 2))
}
//https://www.geeksforgeeks.org/javascript/javascript-program-to-convert-a-string-to-binary/
function strToBin(str) {
    const encoder = new TextEncoder();
    const encoded = encoder.encode(str);
    const binaryArray = Array.from(encoded).map(byte => {
        return byte.toString(2).padStart(8, '0');
    });
    return binaryArray.join('');
}
const TREE = {
    "PROTOCOL": {
        "https:": "0",
        "http:": "1"
    },}

// SCHEMA 
// PROTOCOL -- either 0 or 1  
// TLD      -- from ./codec/tldDist.js
// DOMAINROUTE   -- standard huffman encoding of domain + route
// so in an encoding it becomes {PROTOCOL}{TLD}.{DOMAINROUTE}
// protocol and TLD can be seperated because protocol is always one bit
function toTree(_url) {
    let url = new URL(_url);
    let protocol = TREE["PROTOCOL"][url.protocol];
    let tld = letterDist.encode([url.hostname.split(".").pop()], letterDist.dists.tldDist)
    // has WWW
    let WWW = (url.hostname.split(".")[0] == "www") ? "1" :"0"
    // let TLD = TREE["TLD"][url.hostname.split(".").pop()]
    // // temporary    
    // let parts = url.host.split(".");

    // let theRest = letterDist.encode(
    //     parts.slice(0, -1).join(".") 
    // ) + TLD + letterDist.encode(url.pathname)
    // let f = b87.encode(''.concat(protocol, theRest))
    // return f;
    // removes https:// and encodes it
    let domain = url.origin
        .slice(url.protocol.length+2)
        .split(".")
    domain.splice(-1)
    domain = (domain.length > 1 && domain[0] == "www") ? domain.slice(1) : domain
    domain = domain.join()
    let route = url.href.slice(url.origin.length)
    let final =`${b87.encode("".concat(protocol, WWW, tld))}.${b87.encode(letterDist.encode(domain, letterDist.dists.domainDist))}.${b87.encode(letterDist.encode(route, letterDist.dists.pathDist))}` 
    return final
}

function decode(txt) {
    let splitStuff = txt.split(".")
    let protocolWWWTLD = b87.decode(splitStuff[0])
    let domain = b87.decode(splitStuff[1])
    let route = b87.decode(splitStuff[2])

    let protocolDecoded = protocolWWWTLD.charAt(0) === "0"
        ? "https://"
        : "http://";
    let WWW = protocolWWWTLD.charAt(1) === "0" ? "" : "www."
    let tldDecoded = letterDist.decode(protocolWWWTLD.slice(2), letterDist.dists.tldDist)
    let domainDecoded = letterDist.decode(domain, letterDist.dists.domainDist)
    let routeDecoded = letterDist.decode(route, letterDist.dists.pathDist)
    
    return `${protocolDecoded}${WWW}${domainDecoded}.${tldDecoded}${routeDecoded}`
}

// TODO: Allow either multi encoding/decoding OR run a tokenizer on the raw binary strings and encode THOSE
(() => {
    let url = "https://www.google.com/?q=ieatbabies"
    let encoded = toTree(url)
    let decoded = decode(encoded)
    let success = (encoded == url)
    console.log("Raw: " + url)
    console.log("Encoded: " + encoded)
    console.log("Decoded: " + decoded)
    console.log("Successful: " + success);
    console.log("Saved size: " + (1-   (encoded.length/url.length))*100   + "%")
})()
