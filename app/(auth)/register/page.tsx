"use client";

import { useForm } from "react-hook-form";
import { useRegister } from "../../features/auth/hooks/useAuth";
import { TextField, Button, Box, Paper, Typography } from "@mui/material";

export default function RegisterPage() {
  const { register, handleSubmit } = useForm();

  const registerMutation = useRegister();

  const onSubmit = (data: any) => {
    registerMutation.mutate(data, {
      onSuccess: () => {
        alert("Registration successful");
      },
      onError: () => {
        alert("Registration failed. Please try again.");
      },
    });
  };

  return (
    <Box
      suppressHydrationWarning
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 8,
        background: "radial-gradient(circle at top, rgba(33, 150, 243, 0.16), transparent 28%), radial-gradient(circle at bottom right, rgba(102, 108, 255, 0.2), transparent 24%), #fafafa",
      }}
    >
      <Paper
        elevation={10}
        sx={{
          width: "100%",
          maxWidth: 460,
          p: { xs: 4, sm: 5 },
          borderRadius: 4,
          bgcolor: "rgba(255, 255, 255, 0.92)",
          boxShadow: "0 20px 60px rgba(15, 23, 42, 0.12)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(145, 158, 171, 0.16)",
        }}
      >
        <Box sx={{ mb: 4, display: "flex", flexDirection: "column", gap: 1 }}>
          <Box sx={{ width: 44, height: 4, borderRadius: 2, bgcolor: "primary.main" }} />
          <Typography variant="h4" component="h1" fontWeight={700}>
            Create your account
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Start tracking your activities with a clean, modern dashboard experience.
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <TextField
            fullWidth
            label="Email"
            variant="outlined"
            margin="normal"
            type="email"
            autoComplete="email"
            {...register("email")}
            sx={{ mt: 1 }}
          />
          <TextField
            fullWidth
            label="Password"
            variant="outlined"
            margin="normal"
            type="password"
            autoComplete="new-password"
            {...register("password")}
            sx={{ mt: 2 }}
          />

          <Button
            fullWidth
            variant="contained"
            type="submit"
            size="large"
            sx={{
              mt: 4,
              py: 1.5,
              textTransform: "none",
              fontWeight: 700,
              boxShadow: "0 12px 24px rgba(37, 99, 235, 0.18)",
            }}
          >
            Register
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
