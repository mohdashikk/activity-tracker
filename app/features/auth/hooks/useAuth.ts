import { useMutation } from "@tanstack/react-query";
import { loginUser, registerUser } from "@/app/services/authServices";


type AuthPayload = {
  email: string;
  password: string;
};

export const useLogin = () => {
  return useMutation({
    mutationFn: ({ email, password }: AuthPayload) => {
      return loginUser(email, password);
      alert("login success")
    },

 
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: ({ email, password }: AuthPayload) => {
      return registerUser(email, password);
    },
  });
};
