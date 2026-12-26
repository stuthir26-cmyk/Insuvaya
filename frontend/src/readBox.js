// Finds out what to show about the box: noBox, returned, linked, offline or problem.
import { api } from "./api.js";

export async function readBox() {
  try {
    const box = await api("/my-box");
    if (box.status !== "given") return { state: "returned" };
    return { state: "linked", level: await api("/reminders/status") };
  } catch (error) {
    if (error.status === 401) return { state: "noBox" };
    return { state: navigator.onLine ? "problem" : "offline" };
  }
}
