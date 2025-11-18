import { useEffect, useState } from 'react';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { axiosClient } from '../../api/axiosClient';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

interface Usuario {
  id: number;
  nombre: string;
  clave: string;
  rol: 'ADMIN' | 'PILOTO' | 'CLIENTE';
}

export default function UsuariosList() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const navigate = useNavigate();
    const user = useAuthStore((state) => state.user);
  console.log(user);  
  useEffect(() => {
    axiosClient.get<Usuario[]>('/usuarios')
      .then(resp => setUsuarios(resp.data))
      .catch(console.error);
  }, []);

  const eliminar = async (id: number) => {
    if (!confirm('¿Seguro que deseas eliminar este usuario?')) return;
    await axiosClient.delete(`/usuarios/${id}`);
    setUsuarios(prev => prev.filter(u => u.id !== id));
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        py: 4,
      }}
    >
      <Paper
        sx={{
          width: '100%',
          maxWidth: 1100,
          p: 4,
          borderRadius: 5,
          border: '1px solid rgba(148,163,184,0.24)',
          background:
            'linear-gradient(160deg, rgba(17,25,40,0.92) 0%, rgba(8,13,23,0.94) 100%)',
          boxShadow: '0 30px 60px -25px rgba(2,6,23,0.7)',
          backdropFilter: 'blur(18px)',
        }}
      >
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          mb={3}
        >
          <Box>
            <Typography variant="h5" fontWeight={700} color="#f8fafc">
              Usuarios
            </Typography>
            <Typography variant="body2" color="rgba(148,163,184,0.75)">
              Gestión de usuarios del sistema.
            </Typography>
          </Box>
          <Button
            onClick={() => navigate('/usuarios/nuevo')}
            sx={{
              borderRadius: 3,
              px: 3,
              py: 1,
              textTransform: 'none',
              fontWeight: 600,
              background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
              color: '#f8fafc',
              '&:hover': {
                background: 'linear-gradient(135deg, #1d4ed8 0%, #6d28d9 100%)',
              },
            }}
          >
            Nuevo usuario
          </Button>
        </Stack>

        <Table
          size="small"
          sx={{
            '& thead th': {
              color: '#94a3b8',
              fontWeight: 600,
              letterSpacing: 1,
              borderBottom: '1px solid rgba(148,163,184,0.18)',
              bgcolor: 'rgba(148,163,184,0.05)',
            },
            '& tbody td': {
              color: '#e2e8f0',
              borderBottom: '1px solid rgba(148,163,184,0.12)',
            },
            '& tbody tr:hover': {
              background: 'rgba(59,130,246,0.08)',
            },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Nombre</TableCell>
              <TableCell>Clave</TableCell>
              <TableCell>Rol</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {usuarios.map(usuario => (
              <TableRow key={usuario.id} hover>
                <TableCell>{usuario.id}</TableCell>
                <TableCell>{usuario.nombre}</TableCell>
                <TableCell>{usuario.clave}</TableCell>
                <TableCell>
                  <Chip
                    label={usuario.rol}
                    size="small"
                    sx={{
                      color: '#0f172a',
                      fontWeight: 600,
                      letterSpacing: 1,
                      bgcolor:
                        usuario.rol === 'ADMIN'
                          ? 'rgba(59,130,246,0.35)'
                          : usuario.rol === 'PILOTO'
                            ? 'rgba(249,115,22,0.35)'
                            : 'rgba(34,197,94,0.35)',
                    }}
                  />
                </TableCell>
                <TableCell align="right">
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    <Button
                      size="small"
                      onClick={() => navigate(`/usuarios/${usuario.id}/editar`)}
                      sx={{
                        textTransform: 'none',
                        color: '#60a5fa',
                        '&:hover': { color: '#93c5fd' },
                      }}
                    >
                      Editar
                    </Button>
<Button
  size="small"
  color="error"
  onClick={() => eliminar(usuario.id)}
  sx={{
    textTransform: 'none',
    color: '#f87171',
    '&:hover': { color: '#fca5a5' },
  }}
  disabled={usuario.rol === 'ADMIN' && user?.rol === usuario.rol}
>
  Eliminar
</Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
            {usuarios.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4, color: '#94a3b8' }}>
                  No hay usuarios registrados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}