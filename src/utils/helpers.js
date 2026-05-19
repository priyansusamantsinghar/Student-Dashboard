export const daysLeft = (due) => Math.ceil((new Date(due) - new Date()) / 86400000);
export const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
export const initials = (name) => name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
export const fmtBytes = (n) => n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`;
export const fileToB64 = (file) => new Promise((res, rej) => {
  const r = new FileReader();
  r.onload = () => res(r.result);
  r.onerror = () => rej("err");
  r.readAsDataURL(file);
});
