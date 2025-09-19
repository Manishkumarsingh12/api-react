// utils/validation.js
export const validateRegister = (input) => {
  let isValid = true;
  const newErrors = {};

  if (input.name === "" || /\d/.test(input.name)) {
    newErrors.name = "Please enter your name properly.";
    isValid = false;
  }

  if (input.email === "" || !input.email.includes("@") || !input.email.includes(".")) {
    newErrors.email = "Please enter a valid email address.";
    isValid = false;
  }

  if (input.password === "" || input.password.length < 6) {
    newErrors.password = "Please enter a password with at least 6 characters.";
    isValid = false;
  }

  if (input.role === "") {
    newErrors.role = "Please enter your role.";
    isValid = false;
  }

  if (input.phoneNumber === "" || input.phoneNumber.length !== 10) {
    newErrors.phoneNumber = "Please enter a 10-digit phone number.";
    isValid = false;
  }

  if (input.dateOfBirth === "") {
    newErrors.dateOfBirth = "Please select your date of birth.";
    isValid = false;
  }

  return { isValid, newErrors };
};
