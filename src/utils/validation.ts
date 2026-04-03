export const getValidationError = (input: HTMLInputElement | null): string => {
  if (!input) return "";

  const trimmedValue = input.value.trim();

  // если в поле только пробелы
  if (input.validity.valueMissing || trimmedValue.length === 0) {
    return "Пустое поле";
  }
//изм ! только для текста
  if (input.type === 'text'&& trimmedValue.length < 2) {
    return "Минимальное количество символов: 2";
  }

  if (input.validity.patternMismatch) {
    return input.getAttribute("data-error-message") || "Неверный формат";
  }

  if (input.name === 'user-name') {
    const pattern = /^[A-Za-zА-Яа-яЁё\s-]+$/;
    if (!pattern.test(trimmedValue)) {
      return "Разрешены только латинские, кириллические буквы, знаки дефиса и пробелы";
    }
  }

  // if (input.validity.patternMismatch && input.pattern) {
  //   return input.getAttribute("data-error-message") || "Неверный формат ссылки";}

 if (input.type === 'url') {
    if (input.value.startsWith('file://') || input.value.match(/^[A-Za-z]:\\/)) {
        return "только http:// ссылки";
    } 
    //это проверка на расширение
    const isValidImageUrl = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(input.value);
    if (!isValidImageUrl) {
      return "только изобрадение типа: jpg, png, etc.";
    }
  }

  if (!input.validity.valid) {
    return input.validationMessage;
  }

  //всё хорошо
  return "";
};