export const validateMobile = (mobile: string) => {
  const regex = /^03\d{9}$/;
  return regex.test(mobile);
};

export const validateCNIC = (cnic: string) => {
  if (cnic.trim() === "") return true;

  const regex = /^\d{13}$/;
  return regex.test(cnic);
};

export const validateEmail = (email: string) => {
  if (email.trim() === "") return true;

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validateRequired = (value: string) => {
  return value.trim() !== "";
};