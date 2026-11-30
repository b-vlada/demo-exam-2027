import { ref, computed } from "vue";
import { IUser } from "../types/user";

const user = ref<IUser>();

export function getUserFromLocalStorage() {
  const userFromLocalStorage = localStorage.getItem("user");

  if (userFromLocalStorage) user.value = JSON.parse(userFromLocalStorage);
}

export function saveUser(userToSave: IUser) {
  user.value = userToSave;
  localStorage.setItem("user", JSON.stringify(userToSave));
}

export function deleteUser() {
  user.value = undefined;
  localStorage.removeItem("user");
}

export const userId = computed(() => user.value?._id);
export const isAdmin = computed(() => user.value?.isAdmin);
export const isAuth = computed(() => !!user.value?._id);
