import React, { useState } from 'react';
import { Box, TextField, Button, MenuItem, Typography, Paper } from '@mui/material';
import { axiosClient } from '../../api/axiosClient';

const roles = [
  { value: 'CLIENTE', label: 'Cliente' },
  { value: 'PILOTO', label: 'Piloto' },
];

export default function UsuarioForm() {
  const [clave, setClave] = useState('');
  const [nombre, setNombre] = useState('');
  const [rol, setRol] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await axiosClient.post('/usuarios', {
        clave,
        nombre,
        rol,
      });
      setSuccess('Usuario creado correctamente');
      setClave('');
      setNombre('');
      setRol('');
    } catch (err: any) {
      setError('Error al crear usuario');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'none', // deja el fondo del layout
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          minWidth: 350,
          background: 'rgba(30, 41, 59, 0.95)', // azul oscuro semitransparente
          color: '#fff',
        }}
      >
        <Typography variant="h5" fontWeight={700} align="center" gutterBottom>
          Crear Usuario
        </Typography>
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <TextField
            label="Clave"
            value={clave}
            onChange={(e) => setClave(e.target.value)}
            required
            InputLabelProps={{ style: { color: '#fff' } }}
            InputProps={{ style: { color: '#fff' } }}
            sx={{
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: '#3b82f6' },
                '&:hover fieldset': { borderColor: '#2563eb' },
                '&.Mui-focused fieldset': { borderColor: '#2563eb' },
              },
            }}
          />
          <TextField
            label="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            InputLabelProps={{ style: { color: '#fff' } }}
            InputProps={{ style: { color: '#fff' } }}
            sx={{
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: '#3b82f6' },
                '&:hover fieldset': { borderColor: '#2563eb' },
                '&.Mui-focused fieldset': { borderColor: '#2563eb' },
              },
            }}
          />
          
<TextField
            select
            label="Rol"
            value={rol}
            onChange={(e) => setRol(e.target.value)}
            required
            InputLabelProps={{ style: { color: '#fff' } }}
            InputProps={{ style: { color: '#fff' } }}
            sx={{
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: '#3b82f6' },
                '&:hover fieldset': { borderColor: '#2563eb' },
                '&.Mui-focused fieldset': { borderColor: '#2563eb' },
              },
            }}
          >
            {roles.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
          <Button type="submit" variant="contained" color="primary" disabled={loading}>
            {loading ? 'Creando...' : 'CREAR'}
          </Button>
          {error && <Typography color="error">{error}</Typography>}
          {success && <Typography color="primary">{success}</Typography>}
        </Box>
      </Paper>
    </Box>
  );
}