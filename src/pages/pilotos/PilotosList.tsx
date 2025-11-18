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

interface Piloto {
  id: number;
  usuarioId: number;
  licencia: string;
}

export default function PilotosList() {
  const [pilotos, setPilotos] = useState<Piloto[]>([]);

  useEffect(() => {
    axiosClient.get<Piloto[]>('/pilotos')
      .then(resp => setPilotos(resp.data))
      .catch(console.error);
  }, []);

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Pilotos
      </Typography>

      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Usuario ID</TableCell>
            <TableCell>Licencia</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {pilotos.map(piloto => (
            <TableRow key={piloto.id} hover>
              <TableCell>{piloto.id}</TableCell>
              <TableCell>{piloto.usuarioId}</TableCell>
              <TableCell>{piloto.licencia}</TableCell>
            </TableRow>
          ))}
          {pilotos.length === 0 && (
            <TableRow>
              <TableCell colSpan={3} align="center" sx={{ py: 4 }}>
                No hay pilotos registrados.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Paper>
  );
}