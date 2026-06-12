import type { Handle } from "@sveltejs/kit";

export const handle: Handle = ({ event, resolve }) => {
  console.log("CF_VERSION_METADATA:", event.platform?.env?.CF_VERSION_METADATA);
  return resolve(event);
};
