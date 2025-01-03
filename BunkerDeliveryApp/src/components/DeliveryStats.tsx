import React from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  useTheme,
  alpha,
  LinearProgress,
  CircularProgress,
  Tooltip,
  IconButton,
} from '@mui/material';
import {
  DirectionsBoat as DirectionsBoatIcon,
  LocalShipping as LocalShippingIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  Pending as PendingIcon,
  LocalGasStation as LocalGasStationIcon,
  TrendingUp as TrendingUpIcon,
  MoreVert as MoreVertIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const MotionPaper = motion(Paper);
const MotionBox = motion(Box);

interface DeliveryStats {
  total: number;
  inProgress: number;
  completed: number;
  scheduled: number;
  fuelTypes: {
    [key: string]: number;
  };
}

interface Props {
  statistics: DeliveryStats;
}

export const DeliveryStats: React.FC<Props> = ({ statistics }) => {
  const theme = useTheme();

  const stats = [
    {
      label: 'Total Deliveries',
      value: statistics.total,
      icon: DirectionsBoatIcon,
      color: theme.palette.primary.main,
      description: 'Total number of deliveries in the system',
    },
    {
      label: 'In Progress',
      value: statistics.inProgress,
      icon: PendingIcon,
      color: theme.palette.warning.main,
      description: 'Deliveries currently in transit',
    },
    {
      label: 'Completed',
      value: statistics.completed,
      icon: CheckCircleIcon,
      color: theme.palette.success.main,
      description: 'Successfully completed deliveries',
    },
    {
      label: 'Scheduled',
      value: statistics.scheduled,
      icon: ScheduleIcon,
      color: theme.palette.info.main,
      description: 'Upcoming planned deliveries',
    },
  ];

  const totalFuelDeliveries = Object.values(statistics.fuelTypes || {}).reduce((a, b) => a + b, 0);
  const completionRate = statistics.total > 0 
    ? ((statistics.completed / statistics.total) * 100).toFixed(1) 
    : 0;

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <Grid container spacing={2}>
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Grid item xs={12} sm={6} md={3} key={stat.label}>
                <MotionPaper
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  elevation={0}
                  sx={{
                    p: 2.5,
                    height: '100%',
                    minHeight: 120,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    bgcolor: alpha(stat.color, 0.02),
                    border: `1px solid ${alpha(stat.color, 0.1)}`,
                    borderRadius: 2,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: `0 8px 24px ${alpha(stat.color, 0.15)}`,
                      bgcolor: alpha(stat.color, 0.05),
                      '& .stat-icon': {
                        transform: 'scale(1.1)',
                      }
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box
                      className="stat-icon"
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        bgcolor: alpha(stat.color, 0.1),
                        transition: 'transform 0.3s ease',
                      }}
                    >
                      <Icon
                        sx={{
                          fontSize: 24,
                          color: stat.color,
                        }}
                      />
                    </Box>
                    <Tooltip title={stat.description}>
                      <InfoIcon sx={{ fontSize: 16, color: 'text.secondary', opacity: 0.5 }} />
                    </Tooltip>
                  </Box>
                  <Box>
                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 700,
                        color: stat.color,
                        mb: 0.5,
                        fontSize: '2rem',
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: alpha(theme.palette.text.primary, 0.7),
                        fontWeight: 500,
                      }}
                    >
                      {stat.label}
                    </Typography>
                  </Box>
                </MotionPaper>
              </Grid>
            );
          })}
        </Grid>
      </Grid>

      <Grid item xs={12}>
        <MotionPaper
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          elevation={0}
          sx={{
            p: 3,
            height: '100%',
            bgcolor: alpha(theme.palette.primary.main, 0.02),
            border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
            borderRadius: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Box
              sx={{
                p: 1,
                borderRadius: 1.5,
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                mr: 1.5,
              }}
            >
              <LocalGasStationIcon
                sx={{
                  fontSize: 20,
                  color: theme.palette.primary.main,
                }}
              />
            </Box>
            <Box>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 600,
                  color: theme.palette.text.primary,
                  lineHeight: 1,
                  mb: 0.5,
                }}
              >
                Fuel Distribution
              </Typography>
              <Typography 
                variant="caption" 
                sx={{ 
                  color: theme.palette.text.secondary,
                  fontWeight: 500,
                }}
              >
                {completionRate}% Completion Rate
              </Typography>
            </Box>
          </Box>

          <Box sx={{ mt: 2 }}>
            {Object.entries(statistics.fuelTypes || {}).map(([type, count], index) => {
              const percentage = totalFuelDeliveries > 0 ? (count / totalFuelDeliveries) * 100 : 0;
              return (
                <MotionBox
                  key={type}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + (index * 0.1) }}
                  sx={{ mb: 2 }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mb: 0.5,
                    }}
                  >
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {type}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="caption" color="text.secondary">
                        {count} deliveries
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ 
                          color: theme.palette.primary.main,
                          fontWeight: 600,
                          minWidth: 45,
                          textAlign: 'right',
                        }}
                      >
                        {percentage.toFixed(1)}%
                      </Typography>
                    </Box>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={percentage}
                    sx={{
                      height: 6,
                      borderRadius: 3,
                      bgcolor: alpha(theme.palette.primary.main, 0.08),
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 3,
                        background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
                      },
                    }}
                  />
                </MotionBox>
              );
            })}
          </Box>
        </MotionPaper>
      </Grid>
    </Grid>
  );
}; 