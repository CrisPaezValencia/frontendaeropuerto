import { useEffect, useState } from 'react';
import { axiosClient } from '../../api/axiosClient';
import {
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  Button,
  Stack,
} from '@mui/material';
import { useAuthStore } from '../../store/authStore';
import { useNavigate } from 'react-router-dom';

interface Vuelo {
  id: number;
  fechaCompra: string;
  fechaSalida: string;
  fechaLlegada: string;
  agenciaViajes: string | null;
  aerolinea: string | null;
  numero: string;
  estado: string | null;
  valor: number | null;
  clienteId: number | null;
  puesto: string | null;
  avionId: number | null;
  aeropuertoSalidaId: number | null;
  aeropuertoLlegadaId: number | null;
  pilotoId: number | null;
}

export default function VuelosList() {
  const [vuelos, setVuelos] = useState<Vuelo[]>([]);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVuelos = async () => {
      const response = await axiosClient.get<Vuelo[]>('/vuelos');
      setVuelos(response.data);
    };
    fetchVuelos().catch(console.error);
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar este vuelo?')) return;
    await axiosClient.delete(`/vuelos/${id}`);
    setVuelos((prev) => prev.filter((v) => v.id !== id));
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <div>
          <Typography variant="h5" gutterBottom>
            Vuelos
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {user?.rol === 'ADMIN'
              ? 'Administra todos los vuelos del sistema.'
              : 'Listado de vuelos asignados para tu rol.'}
          </Typography>
        </div>
        {user?.rol === 'ADMIN' && (
          <Button variant="contained" onClick={() => navigate('/vuelos/nuevo')}>
            Nuevo vuelo
          </Button>
        )}
      </Stack>

      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Número</TableCell>
            <TableCell>Salida</TableCell>
            <TableCell>Llegada</TableCell>
            <TableCell>Agencia</TableCell>
            <TableCell>Estado</TableCell>
            <TableCell>Valor</TableCell>
            <TableCell>Cliente ID</TableCell>
            <TableCell>Piloto ID</TableCell>
            {user?.rol === 'ADMIN' && <TableCell>Acciones</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {vuelos.map((vuelo) => (
            <TableRow key={vuelo.id}>
              <TableCell>{vuelo.numero}</TableCell>
              <TableCell>{new Date(vuelo.fechaSalida).toLocaleString()}</TableCell>
              <TableCell>{new Date(vuelo.fechaLlegada).toLocaleString()}</TableCell>
              <TableCell>{vuelo.agenciaViajes ?? '—'}</TableCell>
              <TableCell>
                <Chip
                  label={vuelo.estado ?? 'Sin estado'}
                  color={
                    vuelo.estado === 'Confirmado'
                      ? 'success'
                      : vuelo.estado === 'Pendiente'
                      ? 'warning'
                      : 'default'
                  }
                  size="small"
                />
              </TableCell>
              <TableCell>
                {vuelo.valor ? `$${vuelo.valor.toLocaleString('es-CO')}` : '—'}
              </TableCell>
              <TableCell>{vuelo.clienteId ?? '—'}</TableCell>
              <TableCell>{vuelo.pilotoId ?? '—'}</TableCell>
              {user?.rol === 'ADMIN' && (
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    <Button
                      size="small"
                      onClick={() => navigate(`/vuelos/${vuelo.id}/editar`)}
                    >
                      Editar
                    </Button>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => handleDelete(vuelo.id)}
                    >
                      Eliminar
                    </Button>
                  </Stack>
                </TableCell>
              )}
            </TableRow>
          ))}
          {vuelos.length === 0 && (
            <TableRow>
              <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                No hay vuelos disponibles para tu rol.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Paper>
  );
}