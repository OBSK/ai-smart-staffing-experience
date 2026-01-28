import axios from 'axios';

/**
 * Realiza el flujo Device Code con Okta Authorization Server.
 * Requiere issuer (hasta /oauth2/<authServerId>) y clientId.
 */
export async function deviceCodeLogin({ issuer, clientId, scopes }) {
  const scope = scopes.join(' ');
  const deviceCodeEndpoint = `${issuer}/v1/device/authorize`;
  const tokenEndpoint = `${issuer}/v1/token`;

  // 1. Solicitar device code
  let dc;
  try {
    const response = await axios.post(deviceCodeEndpoint, new URLSearchParams({
      client_id: clientId,
      scope
    }), { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
    dc = response.data;
  } catch (err) {
    if (err.response) {
      console.error('Error solicitando Device Code:', err.response.status, JSON.stringify(err.response.data, null, 2));
    }
    throw err;
  }

  console.log('\n=== Device Code ===');
  if (dc.verification_uri_complete) {
    console.log('Abra la URL en el navegador para autorizar:');
    console.log(dc.verification_uri_complete);
  } else {
    console.log('Visite:', dc.verification_uri, ' y use el código:', dc.user_code);
  }

  // 2. Polling token
  const intervalMs = (dc.interval || 5) * 1000;
  const deadline = Date.now() + (dc.expires_in * 1000);
  while (Date.now() < deadline) {
    await wait(intervalMs);
    try {
      const body = new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:device_code',
        device_code: dc.device_code,
        client_id: clientId
      });
      const { data: token } = await axios.post(tokenEndpoint, body, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });
      return token; // { access_token, refresh_token?, token_type, expires_in, ... }
    } catch (err) {
      if (err.response) {
        const e = err.response.data?.error;
        if (e === 'authorization_pending') continue;
        if (e === 'slow_down') { await wait(intervalMs + 2000); continue; }
        if (e === 'expired_token') throw new Error('Device code expirado');
        throw new Error(`Error token endpoint: ${e}`);
      }
      throw err;
    }
  }
  throw new Error('Timeout esperando autorización de usuario.');
}

function wait(ms) { return new Promise(r => setTimeout(r, ms)); }
