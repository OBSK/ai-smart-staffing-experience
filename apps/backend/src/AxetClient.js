import fs from 'fs';
import path from 'path';
import axios from 'axios';
import { deviceCodeLogin } from './auth/oktaDeviceCode.js';

const DEFAULT_CONFIG = {
  okta: {
    issuer: 'https://onentt.okta.com/oauth2/ausf3mzucjRGKYWLy417',
    clientId: '0oafbxnffaeuydB7l417',
    scopes: ['openid', 'profile', 'offline_access']
  },
  urls: {
    core: 'https://axet.nttdata.com/api/core',
    // Base URL for metadata/catalog
    manager: 'https://axet.nttdata.com/api/enabler-manager',
    // Base URL for inference (AI SDK)
    llm: 'https://axet.nttdata.com/api/llm-enabler'
  },
  dirs: {
    config: path.join(process.cwd(), '.axet')
  }
};

export class AxetClient {
  constructor(config = {}) {
    this.config = {
      ...DEFAULT_CONFIG,
      ...config,
      urls: { ...DEFAULT_CONFIG.urls, ...config.urls },
      okta: { ...DEFAULT_CONFIG.okta, ...config.okta }
    };

    if (!fs.existsSync(this.config.dirs.config)) {
      fs.mkdirSync(this.config.dirs.config, { recursive: true });
    }

    this.tokenFile = path.join(this.config.dirs.config, 'token.json');
    this._token = null;
  }

  // =================================================================
  // AUTHENTICATION
  // =================================================================

  async getAccessToken() {
    // 1. Load from memory
    if (this._token && this._isValid(this._token)) {
      return this._token.access_token;
    }

    // 2. Load from disk
    const diskToken = this._loadTokenFile();
    if (diskToken) {
      if (this._isValid(diskToken)) {
        this._token = diskToken;
        return diskToken.access_token;
      }
      // 3. Refresh if possible
      if (diskToken.refresh_token) {
        try {
          console.log('[Auth] Refreshing token...');
          const fresh = await this._refreshToken(diskToken.refresh_token);
          this._handleNewToken(fresh);
          return fresh.access_token;
        } catch (e) {
          console.warn('[Auth] Refresh failed:', e.message);
        }
      }
    }

    // 4. Login
    console.log('[Auth] Starting device login...');
    const fresh = await deviceCodeLogin(this.config.okta);
    this._handleNewToken(fresh);
    return fresh.access_token;
  }

  async getUserInfo() {
    const token = await this.getAccessToken();
    const { data } = await axios.get(`${this.config.okta.issuer}/v1/userinfo`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return data;
  }

  _isValid(t) {
    return t.expires_at && Date.now() < (t.expires_at - 60000); // 1 min buffer
  }

  _handleNewToken(t) {
    const enriched = {
      ...t,
      expires_at: Date.now() + (t.expires_in * 1000)
    };
    this._token = enriched;
    fs.writeFileSync(this.tokenFile, JSON.stringify(enriched, null, 2));
  }

  _loadTokenFile() {
    try {
      if (fs.existsSync(this.tokenFile)) {
        return JSON.parse(fs.readFileSync(this.tokenFile, 'utf8'));
      }
    } catch { }
    return null;
  }

  async _refreshToken(refreshToken) {
    const params = new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
      client_id: this.config.okta.clientId
    });
    const { data } = await axios.post(`${this.config.okta.issuer}/v1/token`, params, {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
    return data;
  }

  // =================================================================
  // CATALOG & PROJECTS
  // =================================================================

  async listProjects() {
    const token = await this.getAccessToken();

    // 1. Get User info to find assigned projects
    // Note: We need the sub (Okta ID)
    const user = await this.getUserInfo();
    const userId = user.sub;

    if (!userId) throw new Error("Could not determine user ID");

    // 2. Get Axet User profile
    let projectIds = [];
    try {
        const { data: axetUser } = await axios.get(`${this.config.urls.core}/v1/users/${userId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        projectIds = axetUser.projects || [];
    } catch (e) {
        // If 404, maybe user not synced, return empty
        return [];
    }

    if (projectIds.length === 0) return [];

    // 3. Search project details
    const { data: searchResult } = await axios.post(
      `${this.config.urls.core}/v1/projects/search`,
      {
        search: { ids: projectIds, active: true },
        pagination: { size: 100 },
        orders: [{ name: 'displayName', direction: 'asc' }]
      },
      {
        headers: {
            Authorization: `Bearer ${token}`,
            'axet-client-origin': 'sdk'
        }
      }
    );

    return searchResult.data || [];
  }

  async listPublicModels() {
    const token = await this.getAccessToken();
    try {
        const { data } = await axios.post(
            `${this.config.urls.manager}/llm-models/search`,
            {
                search: { modelType: 'chat', isPublic: true },
                pagination: { size: 100 }
            },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        return data.data || [];
    } catch (e) {
        console.warn('[Axet] Error listing public models:', e.message);
        return [];
    }
  }

  // =================================================================
  // MODEL CONFIGURATION
  // =================================================================

  /**
   * Get model configuration for connecting to AI providers
   * Returns config object - users handle AI SDK instantiation themselves
   * @param {object} model - The model object returned from listPublicModels
   * @param {string} projectId - The active project ID
   * @returns {Promise<object>} Configuration with baseURL, headers, apiKey, modelId, provider
   */
  async getModelConfig(model, projectId) {
    if (!model) throw new Error("Model is required");
    if (!projectId) throw new Error("Project ID is required");

    const token = await this.getAccessToken();

    // Determine Provider
    const providerSlug = model.provider?.slug || 'openai';
    const clientSlug = model.provider?.client?.slug || model.provider?.slug;

    // Construct Base URL
    const baseURL = `${this.config.urls.llm}/v2/${providerSlug}/${clientSlug}/${projectId}${providerSlug.includes('openai') ? '/v1' : ''}`;

    // Generate headers with model ID
    const headers = {
      'axet-client-origin': 'plugin',
      'axet-asset-id': 'f4f99f6a-6b56-4c9b-9caf-055304bb22e1'
    };

    return {
      baseURL,
      headers,
      apiKey: token,
      modelId: model.model,
      provider: providerSlug
    };
  }
}
