import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Avatar,
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  CircularProgress,
  Alert,
  Stack,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { axiosClient } from '../../api/axiosClient';
import { useAuthStore } from '../../store/authStore';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const schema = yup.object({
  username: yup.string().required('Campo obligatorio'),
  password: yup.string().required('Campo obligatorio'),
});

type FormValues = yup.InferType<typeof schema>;

export default function Login() {
  const setUser = useAuthStore((state) => state.setUser);
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: yupResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    try {
      const response = await axiosClient.post('/auth/login', data);
      setUser(response.data);
      switch (response.data.rol) {
        case 'ADMIN':
          navigate('/dashboard/admin');
          break;
        case 'PILOTO':
          navigate('/dashboard/piloto');
          break;
        case 'CLIENTE':
          navigate('/dashboard/cliente');
          break;
        default:
          navigate('/');
      }
    } catch (error) {
      console.error(error);
      setErrorMessage('Credenciales incorrectas o error en el servidor');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at 20% 20%, rgba(59,130,246,0.18), transparent 55%), radial-gradient(circle at 80% 0%, rgba(124,58,237,0.2), transparent 45%), radial-gradient(circle at 50% 80%, rgba(239,68,68,0.18), transparent 45%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 6,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: 6,
            borderRadius: 5,
            border: '1px solid rgba(148,163,184,0.2)',
            backdropFilter: 'blur(12px)',
            background:
              'linear-gradient(160deg, rgba(15,23,42,0.88) 0%, rgba(9,12,24,0.92) 100%)',
          }}
        >
          <Stack alignItems="center" spacing={2}>
            <Avatar sx={{ bgcolor: 'rgba(59,130,246,0.6)', width: 56, height: 56 }}>
              <LockOutlinedIcon />
            </Avatar>
            <Typography variant="h4" fontWeight={700} color="#f8fafc">
              Gestor de Vuelos
            </Typography>
            <Typography variant="body1" color="rgba(148,163,184,0.8)" align="center">
              Ingresa con tu usuario y contraseña para entrar al sistema.
            </Typography>
          </Stack>

          <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 4 }}>
            <TextField
              label="Usuario"
              variant="filled"
              fullWidth
              {...register('username')}
              error={!!errors.username}
              helperText={errors.username?.message}
              InputProps={{
                disableUnderline: true,
                sx: {
                  borderRadius: 2,
                  bgcolor: 'rgba(30,41,59,0.6)',
                  color: '#f8fafc',
                },
              }}
              InputLabelProps={{
                sx: { color: 'rgba(148,163,184,0.8)' },
              }}
              sx={{ mb: 2 }}
            />
            <TextField
              label="Contraseña"
              type="password"
              variant="filled"
              fullWidth
              {...register('password')}
              error={!!errors.password}
              helperText={errors.password?.message}
              InputProps={{
                disableUnderline: true,
                sx: {
                  borderRadius: 2,
                  bgcolor: 'rgba(30,41,59,0.6)',
                  color: '#f8fafc',
                },
              }}
              InputLabelProps={{
                sx: { color: 'rgba(148,163,184,0.8)' },
              }}
            />

            {errorMessage && (
              <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
                {errorMessage}
              </Alert>
            )}

            <Button
              type="submit"
              fullWidth
              size="large"
              sx={{
                mt: 4,
                py: 1.5,
                borderRadius: 3,
                fontWeight: 600,
                background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                color: '#f8fafc',
                '&:hover': {
                  background: 'linear-gradient(135deg, #1d4ed8 0%, #6d28d9 100%)',
                },
              }}
              disabled={isSubmitting}
            >
              {isSubmitting ? <CircularProgress size={26} color="inherit" /> : 'Ingresar'}
            </Button>

            <Box textAlign="center" mt={3}>
              <Button
                size="small"
                onClick={() => navigate('/remember')}
                sx={{ color: '#a855f7', fontWeight: 500 }}
              >
                ¿Olvidaste tu contraseña?
              </Button>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}