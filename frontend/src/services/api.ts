import type {
  ContactResponse,
  ContactSubmissionRequest,
  ProjectResponse,
  SkillGroupResponse,
} from "@/types/api";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function getApiBaseUrl(): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL must be configured.");
  }

  return baseUrl.replace(/\/+$/, "");
}

function getErrorMessage(payload: unknown, status: number): string {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "error" in payload &&
    typeof payload.error === "string" &&
    payload.error.trim()
  ) {
    return payload.error;
  }

  return `API request failed with status ${status}.`;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  headers.set("Accept", "application/json");

  if (init?.body !== undefined && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(
    `${getApiBaseUrl()}/${path.replace(/^\/+/, "")}`,
    { ...init, headers },
  );
  const responseText = await response.text();
  let payload: unknown;

  if (responseText) {
    try {
      payload = JSON.parse(responseText) as unknown;
    } catch {
      throw new ApiError(
        "The API returned an invalid JSON response.",
        response.status,
      );
    }
  }

  if (!response.ok) {
    throw new ApiError(getErrorMessage(payload, response.status), response.status);
  }

  if (payload === undefined) {
    throw new ApiError("The API returned an empty response.", response.status);
  }

  return payload as T;
}

export function getProjects(): Promise<ProjectResponse[]> {
  return request<ProjectResponse[]>("/projects");
}

export function getProjectById(id: string): Promise<ProjectResponse> {
  return request<ProjectResponse>(`/projects/${encodeURIComponent(id)}`);
}

export function getFeaturedProjects(): Promise<ProjectResponse[]> {
  return request<ProjectResponse[]>("/projects/featured");
}

export function getSkills(): Promise<SkillGroupResponse[]> {
  return request<SkillGroupResponse[]>("/skills");
}

export function submitContact(
  submission: ContactSubmissionRequest,
): Promise<ContactResponse> {
  return request<ContactResponse>("/contact", {
    method: "POST",
    body: JSON.stringify(submission),
  });
}
