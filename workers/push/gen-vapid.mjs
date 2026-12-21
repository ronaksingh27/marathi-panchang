// node gen-vapid.mjs → prints VAPID_PUBLIC_KEY (for config.ts and the Worker) and VAPID_PRIVATE_JWK (Worker secret).
const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const raw = new Uint8Array(await crypto.subtle.exportKey('raw', k.publicKey));
console.log('VAPID_PUBLIC_KEY=' + Buffer.from(raw).toString('base64url'));
console.log('VAPID_PRIVATE_JWK=' + JSON.stringify(await crypto.subtle.exportKey('jwk', k.privateKey)));
