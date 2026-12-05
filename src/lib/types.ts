export type AppRole = "ADMIN" | "STAFF" | "USER";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  title: string;
  desk: string;
  notifyOnFile: boolean;
  role: AppRole;
  permissions: string[];
};

export type FormState = { error: string };

export type RoleOption = { id: string; name: string; description: string };

export type CardFace = {
  id: string;
  year: number;
  sentence: string;
  read: boolean;
  note: string;
  markedAt: Date | null;
  author?: { name: string; email?: string };
  reader?: { name: string; email?: string } | null;
};
