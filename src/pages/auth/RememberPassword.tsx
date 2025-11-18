import { useState } from 'react';
import { axiosClient } from '../../api/axiosClient';
import { Box, Paper, TextField, Button, Typography } from '@mui/material';

export default function RememberPassword() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState<string | null>(null);

  const handleRemember = async () => {
    const response = await axiosClient.get('/auth/remember', {
      params: { username },
    });
    setPassword(response.data.password);
  };

  return (
    <Box minHeight="100vh" display="flex" alignItems="center" justifyContent="center">
      <Paper
        sx={{
          p: 4,
          width: 400,
          bgcolor: 'rgba(30,41,59,0.95)', // fondo oscuro
          color: '#fff',
          borderRadius: 3,
          boxShadow: 8,
        }}
        elevation={8}
      >
        <Typography variant="h5" fontWeight={700} gutterBottom align="center">
          Recuperar contraseña
        </Typography>
        <TextField
          fullWidth
          label="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          margin="normal"
          InputLabelProps={{ style: { color: '#fff' } }}
          InputProps={{ style: { color: '#fff' } }}
          sx={{
            mb: 2,
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: '#3b82f6' },
              '&:hover fieldset': { borderColor: '#2563eb' },
              '&.Mui-focused fieldset': { borderColor: '#2563eb' },
            },
            '& .MuiInputLabel-root': { color: '#fff' },
          }}
        />
        <Button
          variant="contained"
          fullWidth
          onClick={handleRemember}
          sx={{ fontWeight: 700, py: 1.2, fontSize: '1rem', mb: 2 }}
        >
          CONSULTAR
        </Button>
        {password && (
          <Box mt={3} textAlign="center">
            <Typography variant="body1" sx={{ color: '#cbd5e1', fontWeight: 500 }}>
              La contraseña de <strong>{username}</strong> es:
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#3b82f6',
                fontWeight: 700,
                letterSpacing: 1,
                mt: 1,
              }}
            >
              {password}
            </Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
}