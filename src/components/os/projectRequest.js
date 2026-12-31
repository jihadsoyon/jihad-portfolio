const EVENT = "os:project-request";

let pending = null;

export const PROJECT_REQUEST_EVENT = EVENT;

export function requestProject(slug) {
  pending = slug;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(EVENT));
  }
}

export function takeProjectRequest() {
  const slug = pending;
  pending = null;
  return slug;
}