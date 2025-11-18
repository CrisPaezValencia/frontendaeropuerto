import { useEffect, useState } from 'react';
import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow
} from '@mui/material';
import { axiosClient } from '../../api/axiosClient';

interface Cliente {
  id: number;
  usuarioId: number;
  email: string | null;
  telefono: string | null;
}

export default function ClientesList() {
  const [clientes, setClientes] = useState<Cliente[]>([]);

  useEffect(() => {
    axiosClient.get<Cliente[]>('/clientes')
      .then(resp => setClientes(resp.data))
      .catch(console.error);
  }, []);

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Clientes
      </Typography>

      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Usuario ID</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Teléfono</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {clientes.map(cliente => (
            <TableRow key={cliente.id} hover>
              <TableCell>{cliente.id}</TableCell>
              <TableCell>{cliente.usuarioId}</TableCell>
              <TableCell>{cliente.email ?? '—'}</TableCell>
              <TableCell>{cliente.telefono ?? '—'}</TableCell>
            </TableRow>
          ))}
          {clientes.length === 0 && (
            <TableRow>
              <TableCell colSpan={4} align="center" sx={{ py: 4 }}>
                No hay clientes registrados.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Paper>
  );
}