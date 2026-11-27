
import { Directory, File } from "expo-file-system";

// Зберігання відкритих файлів під час роботи застосунку
const openedFiles = new Map<string, File>();
let fileCounter = 0;

// Реєстрація файлу для редагування
export const registerOpenedFile = (file: File) => {
  const fileId = `file-${Date.now()}-${++fileCounter}`;

  openedFiles.set(fileId, file);

  return fileId;
};

// Збереження змін у відкритому файлі
export const saveOpenedFile = (fileId: string, content: string) => {
  const file = openedFiles.get(fileId);

  if (!file) {
    throw new Error("Не вдалося знайти відкритий файл");
  }

  file.write(content);
  openedFiles.delete(fileId);

  return file.name;
};

// Створення папки
export const createFolder = (
  parent: Directory,
  name: string
) => {
  const folder = new Directory(parent, name);
  folder.create();

  return folder;
};

// Створення текстового файлу
export const createTextFile = (
  parent: Directory,
  name: string,
  content: string
) => {
  const fileName = name.toLowerCase().endsWith(".txt")
    ? name
    : `${name}.txt`;

  const file = new File(parent, fileName);

  file.create();
  file.write(content);

  console.log("Створений файл:", file.uri);
  console.log("Інформація після створення:", file.info());

  return file;
};

// Отримання інформації про елемент
export const getFileInfo = (item: Directory | File) => {
  const isDirectory = item instanceof Directory;

  if (isDirectory) {
    return {
      name: item.name,
      type: "Папка",
      size: "—",
      modificationDate: "—",
    };
  }

  const file = item as File;

  const extension = file.name.includes(".")
    ? file.name.split(".").pop()?.toUpperCase()
    : "Без розширення";

  return {
    name: file.name,
    type: extension || "Невідомий тип",
    size: file.size,
    modificationDate: file.modificationTime
      ? new Date(file.modificationTime).toLocaleString("uk-UA")
      : "Невідома дата",
  };
};
