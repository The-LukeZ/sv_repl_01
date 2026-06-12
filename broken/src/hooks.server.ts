import type { Handle } from "@sveltejs/kit";

export const handle: Handle = ({ event, resolve }) => {
  // @ts-expect-error - CF_VERSION_METADATA should only come from app.d.ts but also somehow comes from the node_modules types for some reason, and are "unknown" in the latter, messing up all typings from app.d.ts.
  // Remove the above line to see the error
  console.log("CF_VERSION_METADATA:", event.platform?.env?.CF_VERSION_METADATA);
  return resolve(event);
};
