// export const Permission = {
//   ADMIN: "Admin",
//   USER: "User",
//   GUEST: "Guest",
// } as const;

// export type Permission = typeof Permission[keyof typeof Permission];
export enum Permission {
  ADMIN = "Admin",
  USER = "User",
  GUEST = "Guest",
}
