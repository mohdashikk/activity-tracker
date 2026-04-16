"use client";
import { useForm } from "react-hook-form";
import { useLogin } from "../../features/auth/hooks/useAuth";
import { TextField, Button, Box } from "@mui/material";

export default function loginPage() {
  const { register, handleSubmit } = useForm();
  const loginMutation = useLogin();

  const onSubmit = (data: any) => {
    loginMutation.mutate(data);
  };
  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 10 }}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          fullWidth
          label="Email"
          margin="normal"
          {...register("email")}
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          {...register("password")}
        />

        <Button fullWidth variant="contained" type="submit">
          Login
        </Button>
      </form>
    </Box>
  );
}
