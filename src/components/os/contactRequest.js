export const SERVICE_EVENT = "jihad:service-request";
let pending = "";

export function requestService(title) {
  pending = title;
  window.dispatchEvent(new Event(SERVICE_EVENT));
}

export function takeServiceRequest() {
  const title = pending;
  pending = "";
  return title;
}