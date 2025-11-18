import { useEffect, useState } from 'react';
import { axiosClient } from '../../api/axiosClient';
import { Paper, Typography, List, ListItem, ListItemText, Stack } from '@mui/material';
import StatCard from '../../components/cards/StatCard';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import ScheduleIcon from '@mui/icons-material/Schedule';
import { useAuthStore } from '../../store/authStore';

interface Vuelo {
  id: number;
  fechaSalida: string;
  fechaLlegada: string;
  numero: string;
  aerolinea: string | null;
  estado: string | null;
}

function PilotDashboard() {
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
      <Typography variant="h5">Bienvenido, {user?.username}</Typography>

      <StatCard
        title="Vuelos asignados"
        value={vuelos.length}
        icon={<FlightTakeoffIcon fontSize="large" />}
        color="#1565c0"
      />

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Próximos vuelos
        </Typography>
        <List>
          {vuelos.map(vuelo => (
            <ListItem key={vuelo.id} divider>
              <ListItemText
                primary={`${vuelo.numero} · ${vuelo.aerolinea ?? 'Aerolinea'}`}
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
                    {vuelo.estado}
                  </>
                }
              />
              <ScheduleIcon color="action" />
            </ListItem>
          ))}
          {vuelos.length === 0 && (
            <Typography variant="body2" color="text.secondary" textAlign="center">
              No tienes vuelos asignados actualmente.
            </Typography>
          )}
        </List>
      </Paper>
    </Stack>
  );
}

export default PilotDashboard;