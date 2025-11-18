import React, { useState, useEffect } from 'react';
import { Box, Paper, TextField, Button, Typography, MenuItem, Stack } from '@mui/material';
import { axiosClient } from '../../api/axiosClient';
import { useNavigate, useParams } from 'react-router-dom';

const estados = [
  { value: 'Confirmado', label: 'Confirmado' },
  { value: 'Cancelado', label: 'Cancelado' },
];

function addSeconds(dateStr: string) {
  if (!dateStr) return '';
  if (dateStr.length === 19) return dateStr;
  if (dateStr.length === 16) return dateStr + ':00';
  return dateStr;
}

// Convierte '2025-10-01T17:25:00' a '2025-10-01T17:25' para el input
function toDatetimeLocal(dateStr: string) {
  if (!dateStr) return '';
  return dateStr.slice(0, 16);
}

export default function VueloForm() {
  const { id } = useParams();
  const [form, setForm] = useState({
    fechaCompra: '',
    fechaSalida: '',
    fechaLlegada: '',
    agenciaViajes: '',
    aerolinea: '',
    numero: '',
    estado: '',
    valor: '',
    clienteId: '',
    puesto: '',
    avionId: '',
    aeropuertoSalidaId: '',
    aeropuertoLlegadaId: '',
    pilotoId: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Cargar datos si es edición
  useEffect(() => {
    if (id) {
      setLoading(true);
      axiosClient.get(`/vuelos/${id}`)
        .then(res => {
          const vuelo = res.data;
          setForm({
            fechaCompra: vuelo.fechaCompra || '',
            fechaSalida: toDatetimeLocal(vuelo.fechaSalida),
            fechaLlegada: toDatetimeLocal(vuelo.fechaLlegada),
            agenciaViajes: vuelo.agenciaViajes || '',
            aerolinea: vuelo.aerolinea || '',
            numero: vuelo.numero || '',
            estado: vuelo.estado || '',
            valor: vuelo.valor?.toString() || '',
            clienteId: vuelo.clienteId?.toString() || '',
            puesto: vuelo.puesto || '',
            avionId: vuelo.avionId?.toString() || '',
            aeropuertoSalidaId: vuelo.aeropuertoSalidaId?.toString() || '',
            aeropuertoLlegadaId: vuelo.aeropuertoLlegadaId?.toString() || '',
            pilotoId: vuelo.pilotoId?.toString() || '',
          });
        })
        .catch(() => setError('No se pudo cargar el vuelo'))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const
 payload = {
        ...form,
        fechaSalida: addSeconds(form.fechaSalida),
        fechaLlegada: addSeconds(form.fechaLlegada),
        valor: Number(form.valor),
        clienteId: Number(form.clienteId),
        avionId: Number(form.avionId),
        aeropuertoSalidaId: Number(form.aeropuertoSalidaId),
        aeropuertoLlegadaId: Number(form.aeropuertoLlegadaId),
        pilotoId: Number(form.pilotoId),
      };
      if (id) {
        await axiosClient.put(`/vuelos/${id}`, payload);
        setSuccess('Vuelo actualizado correctamente');
      } else {
        await axiosClient.post('/vuelos', payload);
        setSuccess('Vuelo creado correctamente');
      }
      setTimeout(() => navigate('/vuelos'), 1200);
    } catch (err) {
      setError('Error al guardar vuelo');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box minHeight="100vh" display="flex" alignItems="center" justifyContent="center">
      <Paper
        sx={{
          p: 4,
          minWidth: 400,
          bgcolor: 'rgba(30,41,59,0.95)',
          color: '#fff',
          borderRadius: 3,
          boxShadow: 8,
        }}
      >
        <Typography variant="h5" fontWeight={700} align="center" gutterBottom>
          {id ? 'Editar Vuelo' : 'Crear Vuelo'}
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Stack direction="row" spacing={2}>
            <TextField
              label="Fecha de compra"
              name="fechaCompra"
              type="date"
              value={form.fechaCompra}
              onChange={handleChange}
              InputLabelProps={{ shrink: true, style: { color: '#fff' } }}
              InputProps={{ style: { color: '#fff' } }}
              fullWidth
              required
            />
            <TextField
              label="Valor"
              name="valor"
              type="number"
              value={form.valor}
              onChange={handleChange}
              InputLabelProps={{ style: { color: '#fff' } }}
              InputProps={{ style: { color: '#fff' } }}
              fullWidth
              required
            />
          </Stack>
          <Stack direction="row" spacing={2}>
            <TextField
              label="Fecha de salida"
              name="fechaSalida"
              type="datetime-local"
              value={form.fechaSalida}
              onChange={handleChange}
              InputLabelProps={{ shrink: true, style: { color: '#fff' } }}
              InputProps={{ style: { color: '#fff' } }}
              fullWidth
              required
            />
            <TextField
              label="Fecha de llegada"
              name="fechaLlegada"
              type="datetime-local"
              value={form.fechaLlegada}
              onChange={handleChange}
              InputLabelProps={{ shrink: true, style: { color: '#fff' } }}
              InputProps={{ style: { color: '#fff' } }}
              fullWidth
              required
            />
          </Stack>
          <Stack direction="row" spacing={2}>
            <TextField
              label="Agencia de viajes"
              name="agenciaViajes"
              value={form.agenciaViajes}
              onChange={handleChange}
              InputLabelProps={{ style: { color: '#fff' } }}
              InputProps={{ style: { color: '#fff' } }}
              fullWidth
              required
            />
            <TextField
              label="Aerolínea"
              name="aerolinea"
              value={form.aerolinea}
              onChange={handleChange}
              InputLabelProps={{ style: { color: '#fff' } }}
              InputProps={{ style: { color: '#fff' } }}
              fullWidth
              required
            />
          </Stack>
          <Stack direction="row" spacing={2}>
            <TextField
              label="Número de vuelo"
              name="numero"
              value={form.numero}
              onChange={handleChange}
              InputLabelProps={{ style: { color: '#fff' } }}
              InputProps={{ style: { color: '#fff' } }}
              fullWidth
              required
            />
            <TextField
              select
              label="Estado"
              name="estado"
              value={form.estado}
              onChange={handleChange}
              InputLabelProps={{ style: { color: '#fff' } }}
              InputProps={{ style: { color: '#fff' } }}
              fullWidth
              required
            >
              {estados.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
          <Stack direction="row" spacing={2}>
            <TextField
              label="Cliente ID"
              name="clienteId"
              type="number"
              value={form.clienteId}
              onChange={handleChange}
              InputLabelProps={{ style: { color: '#fff' } }}
              InputProps={{ style: { color: '#fff' } }}
              fullWidth
              required
            />
            <TextField
              label="Puesto"
              name="puesto"
              value={form.puesto}
              onChange={handleChange}
              InputLabelProps={{ style: { color: '#fff' } }}
              InputProps={{ style: { color: '#fff' } }}
              fullWidth
              required
            />
          </Stack>
          <Stack direction="row" spacing={2}>
            <TextField
              label="Avión ID"
              name="avionId"
              type="number"
              value={form.avionId}
              onChange={handleChange}
              InputLabelProps={{ style: { color: '#fff' } }}
              InputProps={{ style: { color: '#fff' } }}
              fullWidth
              required
            />
            <TextField
              label="Piloto ID"
              name="pilotoId"
              type="number"
              value={form.pilotoId}
              onChange={handleChange}
              InputLabelProps={{ style: { color: '#fff' } }}
              InputProps={{ style: { color: '#fff' } }}
              fullWidth
              required
            />
          </Stack>
          <Stack direction="row" spacing={2}>
            <TextField
              label="Aeropuerto salida ID"
              name="aeropuertoSalidaId"
              type="number"
              value={form.aeropuertoSalidaId}
              onChange={handleChange}
              InputLabelProps={{ style: { color: '#fff' } }}
              InputProps={{ style: { color: '#fff' } }}
              fullWidth
              required
            />
            <TextField
              label="Aeropuerto llegada ID"
              name="aeropuertoLlegadaId"
              type="number"
              value={form.aeropuertoLlegadaId}
              onChange={handleChange}
              InputLabelProps={{ style: { color: '#fff' } }}
              InputProps={{ style: { color: '#fff' } }}
              fullWidth
              required
            />
          </Stack>
          <Button type="submit" variant="contained" color="primary" disabled={loading}>
            {loading ? (id ? 'Actualizando...' : 'Creando...') : (id ? 'Actualizar vuelo' : 'Crear vuelo')}
          </Button>
          {error && <Typography color="error">{error}</Typography>}
          {success && <Typography color="primary">{success}</Typography>}
        </Box>
      </Paper>
    </Box>
  );
}