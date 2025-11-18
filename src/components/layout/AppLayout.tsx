import { Outlet, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  CssBaseline,
  Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FlightIcon from '@mui/icons-material/Flight';
import GroupIcon from '@mui/icons-material/Group';
import PersonIcon from '@mui/icons-material/Person';
import AirlineSeatReclineExtraIcon from '@mui/icons-material/AirlineSeatReclineExtra';
import { useAuthStore } from '../../store/authStore';
import { useState } from 'react';
import { axiosClient } from '../../api/axiosClient';

const drawerWidth = 260;

const menuByRole = {
  ADMIN: [
    { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard/admin' },
    { label: 'Usuarios', icon: <GroupIcon />, path: '/usuarios' },
    { label: 'Clientes', icon: <PersonIcon />, path: '/clientes' },
    { label: 'Pilotos', icon: <AirlineSeatReclineExtraIcon />, path: '/pilotos' },
    { label: 'Vuelos', icon: <FlightIcon />, path: '/vuelos' },
  ],
  PILOTO: [
    { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard/piloto' },
    { label: 'Mis vuelos', icon: <FlightIcon />, path: '/vuelos' },
  ],
  CLIENTE: [
    { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard/cliente' },
    { label: 'Mis vuelos', icon: <FlightIcon />, path: '/vuelos' },
  ],
};

export default function AppLayout() {
  const { user, setUser } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  if (!user) return null;

  const menuItems = menuByRole[user.rol];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const logout = async () => {
    await axiosClient.post('/auth/logout');
    setUser(null);
    navigate('/login');
  };

  const drawer = (
    <Box
      sx={{
        height: '100%',
        bgcolor: 'rgba(10,15,28,0.95)',
        color: '#e5e9f0',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Toolbar sx={{ px: 3 }}>
        <Typography variant="h6" fontWeight={700}>
          Gestor de Vuelos
        </Typography>
      </Toolbar>
      <Divider sx={{ borderColor: 'rgba(148,163,184,0.18)' }} />
      <Box sx={{ px: 3, py: 3 }}>
        <Typography variant="subtitle2" color="rgba(148,163,184,0.7)">
          Sesión iniciada como
        </Typography>
        <Typography variant="h6" color="#f1f5f9" fontWeight={600}>
          {user.username}
        </Typography>
        <Typography variant="caption" sx={{ letterSpacing: 1.5, color: 'rgba(148,163,184,0.6)' }}>
          {user.rol}
        </Typography>
      </Box>
      <Divider sx={{ borderColor: 'rgba(148,163,184,0.18)' }} />
      <List sx={{ flexGrow: 1, px: 1, mt: 1 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.path}
            onClick={() => navigate(item.path)}
            sx={{
              borderRadius: 2,
              color: '#e5e9f0',
              mb: 0.5,
              '&.Mui-selected, &.Mui-selected:hover': {
                bgcolor: 'rgba(59,130,246,0.18)',
              },
              '&:hover': {
                bgcolor: 'rgba(59,130,246,0.12)',
              },
            }}
          >
            <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
      <Divider sx={{ borderColor: 'rgba(148,163,184,0.18)' }} />
      <List sx={{ px: 1, pb: 2 }}>
        <ListItemButton
          onClick={logout}
          sx={{
            borderRadius: 2,
            color: '#f87171',
            '&:hover': { bgcolor: 'rgba(248,113,113,0.12)' },
          }}
        >
          <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Cerrar sesión" />
        </ListItemButton>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'transparent' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          background: 'linear-gradient(120deg, #0b1424 0%, #202b45 45%, #0b1321 100%)',
          boxShadow: '0 20px 40px rgba(5,10,20,0.65)',
          borderBottom: '1px solid rgba(148,163,184,0.12)',
        }}
      >
        <Toolbar sx={{ minHeight: 72 }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" fontWeight={600}>
            Gestor de Vuelos
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        anchor="left"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            borderRight: '1px solid rgba(148,163,184,0.18)',
            background: 'transparent',
          },
        }}
        open
      >
        {drawer}
      </Drawer>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            borderRight: '1px solid rgba(148,163,184,0.18)',
            background: 'transparent',
          },
        }}
      >
        {drawer}
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: '100vh',
          ml: { md: `${drawerWidth}px` },
          pt: { xs: 11, md: 12 },
          pb: 6,
          px: { xs: 2, md: 5 },
          background: 'radial-gradient(circle at top right, rgba(30,41,59,0.65), rgba(8,11,20,0.95))',
          color: '#f8fafc',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}