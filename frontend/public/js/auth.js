import { signInWithPhoneNumber, RecaptchaVerifier } from "firebase/auth";
import { auth } from "./firebase";

// create recaptcha
export const setupRecaptcha = () => {
  window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {});
};

// send OTP
export const sendOTP = async (phone) => {
  const appVerifier = window.recaptchaVerifier;
  const confirmation = await signInWithPhoneNumber(auth, phone, appVerifier);
  window.confirmationResult = confirmation;
};

// verify OTP
export const verifyOTP = async (otp) => {
  return await window.confirmationResult.confirm(otp);
};