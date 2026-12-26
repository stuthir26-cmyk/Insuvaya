// Asks permission and gives the server this phone's notification address.
import { api } from "./api.js";

export async function turnOnNotifications(sendTo, lang) {
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
    // iPhones land here, because Safari only allows this for Home Screen apps.
    throw new Error("notSupported");
  }
  if ((await Notification.requestPermission()) !== "granted") throw new Error("notAllowed");
  const { key } = await api("/push/key");
  await navigator.serviceWorker.register("/sw.js");
  const worker = await navigator.serviceWorker.ready;
  const phone = await worker.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: key,
  });
  await api(sendTo, { body: { ...phone.toJSON(), lang } });
}

// This phone's notification address, or nothing when reminders are off.
async function current() {
  const worker = await navigator.serviceWorker?.getRegistration("/sw.js");
  return worker?.pushManager?.getSubscription();
}

export const notificationsAreOn = async () => Boolean(await current());

// The server forgets this phone the next time it tries to send a reminder.
export async function turnOffNotifications() {
  await (await current())?.unsubscribe();
}
