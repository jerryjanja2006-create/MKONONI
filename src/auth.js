const accountsKey = "mkononi.accounts";
const rememberedUserKey = "mkononi.remembered-user";

const derivePasswordHash = async (password, salt) => {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Secure password storage is unavailable in this browser.");
  }

  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const key = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: 210000 },
    keyMaterial,
    256
  );

  return Array.from(new Uint8Array(key), (byte) => byte.toString(16).padStart(2, "0")).join("");
};

const getAccounts = () => {
  const savedAccounts = localStorage.getItem(accountsKey);
  if (!savedAccounts) {
    return [];
  }

  const accounts = JSON.parse(savedAccounts);
  if (!Array.isArray(accounts)) {
    throw new Error("Saved account data is invalid. Clear this app's local storage and try again.");
  }

  return accounts;
};

export async function registerAccount(name, password) {
  const normalizedName = name.trim();
  const accounts = getAccounts();

  if (accounts.some((account) => account.name.toLowerCase() === normalizedName.toLowerCase())) {
    return { success: false, reason: "exists" };
  }

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const passwordHash = await derivePasswordHash(password, salt);
  const account = {
    name: normalizedName,
    salt: Array.from(salt, (byte) => byte.toString(16).padStart(2, "0")).join(""),
    passwordHash,
  };

  localStorage.setItem(accountsKey, JSON.stringify([...accounts, account]));
  return { success: true, user: { name: normalizedName } };
}

export async function authenticateAccount(name, password) {
  const normalizedName = name.trim();
  const account = getAccounts().find(
    (savedAccount) => savedAccount.name.toLowerCase() === normalizedName.toLowerCase()
  );

  if (!account) {
    return { success: false };
  }

  const salt = Uint8Array.from(
    account.salt.match(/.{2}/g) || [],
    (byte) => Number.parseInt(byte, 16)
  );
  const passwordHash = await derivePasswordHash(password, salt);

  if (passwordHash !== account.passwordHash) {
    return { success: false };
  }

  return { success: true, user: { name: account.name } };
}

export function getSavedAccountNames() {
  return getAccounts().map((account) => account.name);
}

export function getRememberedUser() {
  const name = localStorage.getItem(rememberedUserKey)?.trim();
  return name ? { name } : null;
}

export function rememberUser(user) {
  localStorage.setItem(rememberedUserKey, user.name);
}

export function clearRememberedUser() {
  localStorage.removeItem(rememberedUserKey);
}
