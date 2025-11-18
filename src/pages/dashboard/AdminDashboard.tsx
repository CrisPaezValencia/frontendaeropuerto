import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import StatCard from '../../components/cards/StatCard';
import { axiosClient } from '../../api/axiosClient';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import GroupsIcon from '@mui/icons-material/Groups';
import Person4Icon from '@mui/icons-material/Person4';

interface Totales {
  usuarios: number;
  clientes: number;
  pilotos: number;
  vuelos: number;
}

export default function AdminDashboard() {
  const [totales, setTotales] = useState<Totales | null>(null);

  useEffect(() => {
    const loadTotals = async () => {
      const [usuarios, clientes, pilotos, vuelos] = await Promise.all([
        axiosClient.get('/usuarios'),
        axiosClient.get('/clientes'),
        axiosClient.get('/pilotos'),
        axiosClient.get('/vuelos'),
      ]);

      setTotales({
        usuarios: usuarios.data.length,
        clientes: clientes.data.length,
        pilotos: pilotos.data.length,
        vuelos: vuelos.data.length,
      });
    };

    loadTotals().catch(console.error);
  }, []);

  if (!totales) {
    return <Typography>Cargando...</Typography>;
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Box>
        <Typography
          variant="h4"
          fontWeight={800}
          sx={{ letterSpacing: 2, mb: 0.5, color: '#f8fafc' }}
        >
          RESUMEN GENERAL
        </Typography>
        <Typography variant="body1" sx={{ color: 'rgba(148,163,184,0.8)' }}>
          Vista rápida del estado actual del sistema de vuelos.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6} lg={3}>
          <StatCard
            title="Usuarios"
            value={totales.usuarios}
            icon={<PeopleAltIcon fontSize="large" />}
            gradient="linear-gradient(145deg,#1f2937 0%,#334155 50%,#1f2937 100%)"
          />
        </Grid>
        <Grid item xs={12} md={6} lg={3}>
          <StatCard
            title="Clientes"
            value={totales.clientes}
            icon={<GroupsIcon fontSize="large" />}
            gradient="linear-gradient(145deg,#113042 0%,#1d4d61 50%,#0a1d2b 100%)"
          />
        </Grid>
        <Grid item xs={12} md={6} lg={3}>
          <StatCard
            title="Pilotos"
            value={totales.pilotos}
            icon={<Person4Icon fontSize="large" />}
            gradient="linear-gradient(145deg,#2d1a45 0%,#4c2674 50%,#1f1033 100%)"
          />
        </Grid>
        <Grid item xs={12} md={6} lg={3}>
          <StatCard
            title="Vuelos"
            value={totales.vuelos}
            icon={<FlightTakeoffIcon fontSize="large" />}
            gradient="linear-gradient(145deg,#3b1a0d 0%,#693019 50%,#281109 100%)"
          />
        </Grid>
      </Grid>
    </Box>
  );
}