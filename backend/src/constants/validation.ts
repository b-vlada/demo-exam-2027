export const LOGIN_PATTERN = /^[a-z0-9]+$/;
export const FULL_NAME_PATTERN = /^[А-ЯЁа-яё]+(?: +[А-ЯЁа-яё]+)*$/;
export const PHONE_PATTERN = /^8\(\d{3}\)\d{3}-\d{2}-\d{2}$/;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

export const LOGIN_MESSAGE = "Логин должен содержать не менее 6 символов: только латиницу и цифры";
export const FULL_NAME_MESSAGE = "ФИО должно содержать только кириллицу и пробелы";
export const PHONE_MESSAGE = "Телефон должен быть в формате 8(XXX)XXX-XX-XX";
export const EMAIL_MESSAGE = "Адрес электронной почты должен выглядеть как name@example.com";
