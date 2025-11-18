import { useEffect, useState } from 'react';
import { axiosClient } from '../../api/axiosClient';
import { Paper, Typography, List, ListItem, ListItemText, Stack } from '@mui/material';
import StatCard from '../../components/cards/StatCard';
import FlightClassIcon from '@mui/icons-material/FlightClass';
import { useAuthStore } from '../../store/authStore';

interface Vuelo {
  id: number;
  fechaSalida: string;
  fechaLlegada: string;
  numero: string;
  aerolinea: string | null;
  estado: string | null;
  puesto: string | null;
}

function ClientDashboard() {
  const { user } = useAuthStore();
  const [vuelos, setVuelos] = useState<Vuelo[]>([]);

  useEffect(() => {
    const fetchVuelos = async () => {
      const response = await axiosClient.get<Vuelo[]>('/vuelos');
      setVuelos(response.data);
    };
    fetchVuelos().catch(console.error);
  }, []);

  return (
    <Stack spacing={3}>
      <Typography variant="h5">Hola, {user?.username}</Typography>

      <StatCard
        title="Vuelos reservados"
        value={vuelos.length}
        icon={<FlightClassIcon fontSize="large" />}
        color="#7b1fa2"
      />

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Próximos viajes
        </Typography>
        <List>
          {vuelos.map(vuelo => (
            <ListItem key={vuelo.id} divider>
              <ListItemText
                primary={`${vuelo.numero} · ${vuelo.aerolinea ?? 'Aerolínea'}`}
                secondary={
                  <>
                    <Typography component="span" variant="body2" color="text.secondary">
                      Salida: {new Date(vuelo.fechaSalida).toLocaleString()}
                    </Typography>
                    {' — '}
                    <Typography component="span" variant="body2" color="text.secondary">
                      Llegada: {new Date(vuelo.fechaLlegada).toLocaleString()}
                    </Typography>
                    {' · '}
                    {vuelo.estado ?? 'Sin estado'} · Puesto: {vuelo.puesto ?? '—'}
                  </>
                }
              />
            </ListItem>
          ))}
          {vuelos.length === 0 && (
            <Typography variant="body2" color="text.secondary" textAlign="center">
              Aún no tienes vuelos reservados.
            </Typography>
          )}
        </List>
      </Paper>
    </Stack>
  );
}

export default ClientDashboard;