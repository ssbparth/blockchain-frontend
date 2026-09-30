import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Assets API
export const mintAsset = async (data: any) => {
  const response = await apiClient.post('/assets/mint', data);
  return response.data;
};

export const getAssets = async (walletAddress: string) => {
  const response = await apiClient.get(`/assets/get/${walletAddress}`);
  return response.data;
};

export const revokeAsset = async (assetId: number) => {
  const response = await apiClient.post('/assets/revoke', {
    asset_id: assetId
  });
  return response.data;
};

// Identity API
export const createIdentity = async (data: any) => {
  const response = await apiClient.post('/identity/create', data);
  return response.data;
};

export const getIdentityStatus = async (wallet: string) => {
  const response = await apiClient.get(
    `/identity/status?wallet=${wallet}`
  );
  return response.data;
};

// Roles API
export const getRole = async (wallet: string) => {
  const response = await apiClient.get(`/roles/get/${wallet}`);
  return response.data;
};

export const assignRole = async (
  data: {
    wallet_address: string;
    role: string;
  }
) => {
  const response = await apiClient.post('/roles/assign', data);
  return response.data;
};

// Guardians & Recovery API
export const getGuardians = async (wallet: string) => {
  const response = await apiClient.get(
    `/recovery/guardians/${wallet}`
  );
  return response.data;
};

export const addGuardian = async (guardianAddress: string) => {
  const response = await apiClient.post(
    '/recovery/guardians/add',
    {
      guardian_address: guardianAddress
    }
  );
  return response.data;
};

// Audit API
export const logAudit = async (
  data: {
    action: string;
    details: string;
  }
) => {
  const response = await apiClient.post('/audit/log', data);
  return response.data;
};

export const getAuditLogs = async () => {
  const response = await apiClient.get('/audit/logs');
  return response.data;
};

// AI API
export const chatWithAI = async (
  messages: {
    role: string;
    content: string;
  }[]
) => {
  const response = await apiClient.post('/ai/chat', {
    messages
  });

  return response.data;
};