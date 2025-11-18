import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import type { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: ReactNode;
  gradient?: string;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  gradient = 'linear-gradient(145deg,#1b2536 0%,#2e3b52 50%,#141a24 100%)',
}: StatCardProps) {
  return (
    <Card
      sx={{
        position: 'relative',
        overflow: 'hidden',
        height: '100%',
        borderRadius: 4,
        background: gradient,
        color: '#f8fafc',
        border: '1px solid rgba(148,163,184,0.2)',
        boxShadow: '0 20px 45px rgba(15,23,42,0.5)',
        backdropFilter: 'blur(8px)',
        px: 2,
        py: 1,
        '&::after': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(60deg, rgba(255,255,255,0.2), transparent 70%)',
          mixBlendMode: 'soft-light',
          opacity: 0.4,
        },
      }}
    >
      <CardContent sx={{ position: 'relative', zIndex: 1 }}>
        <Box display="flex" alignItems="center" gap={2}>
          <Box
            sx={{
              bgcolor: 'rgba(15,23,42,0.55)',
              border: '1px solid rgba(148,163,184,0.25)',
              borderRadius: '18px',
              p: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#93c5fd',
            }}
          >
            {icon}
          </Box>

          <Box>
            <Typography
              variant="subtitle2"
              sx={{ letterSpacing: 1.2, color: 'rgba(226,232,240,0.7)', mb: 0.5 }}
            >
              {title}
            </Typography>
            <Typography variant="h4" fontWeight={700}>
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="rgba(209,213,219,0.65)">
                {subtitle}
              </Typography>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}