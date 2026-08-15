import {
  api,
} from "@/api/client";

import type {
  TinyLiveCapabilityResponse,
  TinyLiveEvidenceArchiveResponse,
  TinyLiveEvidencePackageResponse,
  TinyLivePreflightRequest,
  TinyLivePreflightResponse,
  TinyLiveReadinessClosureResponse,
} from "../types/TinyLivePreflight";

export async function fetchTinyLiveCapability(): Promise<TinyLiveCapabilityResponse> {
  const response =
    await api.get<TinyLiveCapabilityResponse>(
      "/api/execution/tiny-live",
    );

  return response.data;
}

export async function runTinyLivePreflight(
  request:
    TinyLivePreflightRequest,
): Promise<TinyLivePreflightResponse> {
  const response =
    await api.post<TinyLivePreflightResponse>(
      "/api/execution/tiny-live/preflight",
      request,
      {
        validateStatus: (
          status,
        ) =>
          status === 200 ||
          status === 409,
      },
    );

  return response.data;
}

export async function fetchTinyLiveEvidencePackage(): Promise<TinyLiveEvidencePackageResponse> {
  const response =
    await api.get<TinyLiveEvidencePackageResponse>(
      "/api/execution/tiny-live/evidence-package",
    );

  return response.data;
}

export async function fetchTinyLiveEvidenceArchive(): Promise<TinyLiveEvidenceArchiveResponse> {
  const response =
    await api.get<TinyLiveEvidenceArchiveResponse>(
      "/api/execution/tiny-live/evidence-package/archive",
    );

  return response.data;
}

export async function fetchTinyLiveReadinessClosure(): Promise<TinyLiveReadinessClosureResponse> {
  const response =
    await api.get<TinyLiveReadinessClosureResponse>(
      "/api/execution/tiny-live/readiness-closure",
    );

  return response.data;
}

export async function sealTinyLiveEvidencePackage(): Promise<TinyLiveEvidencePackageResponse> {
  const response =
    await api.post<TinyLiveEvidencePackageResponse>(
      "/api/execution/tiny-live/evidence-package/seal",
      {
        confirmationToken:
          "SEAL_TINY_LIVE_EVIDENCE_ONLY",
      },
    );

  return response.data;
}
