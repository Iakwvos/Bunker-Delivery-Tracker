import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Chip,
  Card,
  CardContent,
  CardActions,
  Button,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Divider,
  alpha,
  useTheme,
  Tooltip,
  CircularProgress,
  Zoom,
  Fade,
  Slide,
  LinearProgress,
  Alert,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search as SearchIcon,
  DirectionsBoat as DirectionsBoatIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  LocalShipping as LocalShippingIcon,
  Timeline as TimelineIcon,
  LocationOn as LocationOnIcon,
  AccessTime as AccessTimeIcon,
  LocalGasStation as LocalGasStationIcon,
  TrendingUp as TrendingUpIcon,
  FilterList as FilterListIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { useDeliveryData } from '../hooks/useDeliveryData';
import { DeliveryStats } from './DeliveryStats';
import { DeliveryForm } from './DeliveryForm';
import { deliveryApi } from '../services/api';
import { WelcomeModal } from './WelcomeModal';

const MotionGrid = motion(Grid);
const MotionCard = motion(Card);

export const DeliveryList = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState<any>(null);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const { deliveries, refreshDeliveries, statistics, loading } = useDeliveryData();
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedDeliveryForView, setSelectedDeliveryForView] = useState<any>(null);
  const [showWelcome, setShowWelcome] = useState(() => {
    const hasVisited = localStorage.getItem('hasVisitedBunkerTracker');
    return !hasVisited;
  });

  const handleWelcomeClose = () => {
    setShowWelcome(false);
    localStorage.setItem('hasVisitedBunkerTracker', 'true');
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const filteredDeliveries = deliveries
    .filter(delivery =>
      delivery.vesselName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      delivery.fuelType.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const dateA = new Date(a.deliveryTime).getTime();
      const dateB = new Date(b.deliveryTime).getTime();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    });

  const handleAddClick = () => {
    setFormMode('add');
    setSelectedDelivery(null);
    setFormOpen(true);
  };

  const handleEditClick = (delivery: any) => {
    setFormMode('edit');
    setSelectedDelivery(delivery);
    setFormOpen(true);
  };

  const handleDeleteClick = (delivery: any) => {
    setSelectedDelivery(delivery);
    setDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    try {
      await deliveryApi.deleteDelivery(selectedDelivery.id);
      await refreshDeliveries();
      setDeleteDialogOpen(false);
      setSelectedDelivery(null);
    } catch (error) {
      console.error('Error deleting delivery:', error);
    }
  };

  const handleFormSubmit = async (data: any) => {
    try {
      if (formMode === 'edit' && selectedDelivery) {
        await deliveryApi.updateDelivery(selectedDelivery.id, data);
      } else {
        await deliveryApi.createDelivery(data);
      }
      await refreshDeliveries();
      setFormOpen(false);
      setSelectedDelivery(null);
    } catch (error) {
      console.error('Error submitting delivery:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'InProgress':
        return theme.palette.warning.main;
      case 'Completed':
        return theme.palette.success.main;
      case 'Scheduled':
        return theme.palette.info.main;
      default:
        return theme.palette.grey[500];
    }
  };

  const handleVesselClick = (delivery: any) => {
    if (delivery.currentLocation) {
      navigate('/map', {
        state: {
          focusVessel: {
            id: delivery.id,
            location: [delivery.currentLocation.latitude, delivery.currentLocation.longitude]
          }
        }
      });
    }
  };

  const handleCardClick = (delivery: any) => {
    setSelectedDeliveryForView(delivery);
  };

  return (
    <Box sx={{ 
      height: '100vh',
      overflow: 'auto',
      bgcolor: alpha(theme.palette.primary.main, 0.02),
    }}>
      <WelcomeModal open={showWelcome} onClose={handleWelcomeClose} />
      
      <Box sx={{ p: 3, pb: 8, minHeight: '100%' }}>
        <DeliveryStats statistics={statistics} />

        <Box sx={{ mt: 3, mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search vessels, fuel types..."
            value={searchTerm}
            onChange={handleSearch}
            sx={{
              '& .MuiOutlinedInput-root': {
                bgcolor: 'background.paper',
                borderRadius: 2,
                height: 48,
                transition: 'all 0.3s ease',
                '&:hover': {
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: theme.palette.primary.main,
                    borderWidth: '2px',
                  }
                },
                '&.Mui-focused': {
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: theme.palette.primary.main,
                    borderWidth: '2px',
                  }
                }
              }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" sx={{ fontSize: 20 }} />
                </InputAdornment>
              ),
            }}
          />
          <Tooltip title="Sort by date">
            <IconButton 
              onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
              sx={{ 
                bgcolor: 'background.paper',
                width: 48,
                height: 48,
                borderRadius: 2,
                boxShadow: theme.shadows[1],
                '&:hover': { transform: 'scale(1.05)' },
                transition: 'all 0.2s'
              }}
            >
              <TrendingUpIcon 
                sx={{ 
                  fontSize: 20,
                  transform: sortOrder === 'desc' ? 'rotate(0deg)' : 'rotate(180deg)',
                  transition: 'transform 0.3s ease'
                }} 
              />
            </IconButton>
          </Tooltip>
          <Tooltip title="Add new delivery">
            <Fab 
              color="primary" 
              size="medium"
              onClick={handleAddClick}
              sx={{ 
                width: 48,
                height: 48,
                boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.25)}`,
                '&:hover': {
                  transform: 'scale(1.05) translateY(-2px)',
                  boxShadow: `0 12px 28px ${alpha(theme.palette.primary.main, 0.35)}`,
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              <AddIcon sx={{ fontSize: 20 }} />
            </Fab>
          </Tooltip>
        </Box>

        <Box>
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
              <CircularProgress />
            </Box>
          ) : (
            <AnimatePresence>
              <Grid container spacing={2}>
                {filteredDeliveries.map((delivery, index) => (
                  <MotionGrid 
                    item 
                    xs={12} 
                    sm={6} 
                    md={4} 
                    lg={3} 
                    key={delivery.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <MotionCard 
                      onClick={() => handleCardClick(delivery)}
                      whileHover={{ 
                        y: -8,
                        boxShadow: theme.shadows[8],
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                      sx={{ 
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        borderRadius: 3,
                        bgcolor: 'background.paper',
                        overflow: 'hidden',
                        position: 'relative',
                        cursor: 'pointer',
                      }}
                    >
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          height: 4,
                          bgcolor: getStatusColor(delivery.status),
                        }}
                      />
                      <CardContent sx={{ flexGrow: 1, p: 3 }}>
                        <Stack spacing={2.5}>
                          <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Box
                                sx={{
                                  bgcolor: alpha(getStatusColor(delivery.status), 0.1),
                                  borderRadius: 2,
                                  p: 1,
                                  mr: 2,
                                }}
                              >
                                <DirectionsBoatIcon 
                                  sx={{ 
                                    fontSize: 28,
                                    color: getStatusColor(delivery.status),
                                  }} 
                                />
                              </Box>
                              <Box>
                                <Typography 
                                  variant="h6" 
                                  sx={{ 
                                    fontWeight: 600,
                                    mb: 0.5,
                                    fontSize: '1.1rem',
                                    lineHeight: 1.2,
                                  }}
                                >
                                  {delivery.vesselName}
                                </Typography>
                                <Chip
                                  label={delivery.status.replace('InProgress', 'In Progress')}
                                  size="small"
                                  sx={{
                                    bgcolor: alpha(getStatusColor(delivery.status), 0.1),
                                    color: getStatusColor(delivery.status),
                                    fontWeight: 600,
                                    fontSize: '0.75rem',
                                    height: 24,
                                  }}
                                />
                              </Box>
                            </Box>
                          </Box>

                          <Stack spacing={2} sx={{ mt: 1 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                              <LocalGasStationIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                                {delivery.fuelType} • {delivery.quantity}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                              <LocationOnIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                                {delivery.currentLocation?.name || 'Location not set'}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                              <AccessTimeIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                                {new Date(delivery.deliveryTime).toLocaleString()}
                              </Typography>
                            </Box>
                          </Stack>
                        </Stack>
                      </CardContent>
                    </MotionCard>
                  </MotionGrid>
                ))}
              </Grid>
            </AnimatePresence>
          )}
        </Box>
      </Box>

      <Dialog 
        open={Boolean(selectedDeliveryForView)} 
        onClose={() => setSelectedDeliveryForView(null)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: theme.shadows[8],
          }
        }}
      >
        {selectedDeliveryForView && (
          <>
            <Box sx={{ 
              position: 'relative',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '120px',
                background: `linear-gradient(to bottom right, ${alpha(getStatusColor(selectedDeliveryForView.status), 0.15)}, ${alpha(getStatusColor(selectedDeliveryForView.status), 0.05)})`,
                borderTopLeftRadius: '12px',
                borderTopRightRadius: '12px',
              }
            }}>
              <DialogTitle sx={{ 
                pt: 3,
                pb: 3,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 2,
                position: 'relative',
              }}>
                <Box
                  sx={{
                    bgcolor: alpha(getStatusColor(selectedDeliveryForView.status), 0.1),
                    borderRadius: 2,
                    p: 1.5,
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  <DirectionsBoatIcon 
                    sx={{ 
                      fontSize: 28,
                      color: getStatusColor(selectedDeliveryForView.status),
                    }} 
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                    {selectedDeliveryForView.vesselName}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Chip
                      label={selectedDeliveryForView.status.replace('InProgress', 'In Progress')}
                      size="small"
                      sx={{
                        bgcolor: alpha(getStatusColor(selectedDeliveryForView.status), 0.1),
                        color: getStatusColor(selectedDeliveryForView.status),
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        height: 24,
                        backdropFilter: 'blur(8px)',
                      }}
                    />
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                      ID: {selectedDeliveryForView.id}
                    </Typography>
                  </Box>
                </Box>
                <IconButton 
                  onClick={() => setSelectedDeliveryForView(null)}
                  sx={{ 
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    bgcolor: 'background.paper',
                    boxShadow: theme.shadows[2],
                    '&:hover': { transform: 'scale(1.1)' },
                  }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </DialogTitle>
            </Box>

            <DialogContent sx={{ pt: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Box sx={{ 
                    p: 2, 
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.primary.main, 0.03),
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                  }}>
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                      Delivery Progress
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
                      <Box sx={{ flex: 1 }}>
                        <LinearProgress
                          variant="determinate"
                          value={selectedDeliveryForView.status === 'Completed' ? 100 : 
                                 selectedDeliveryForView.status === 'InProgress' ? 50 : 25}
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            bgcolor: alpha(getStatusColor(selectedDeliveryForView.status), 0.1),
                            '& .MuiLinearProgress-bar': {
                              borderRadius: 3,
                              background: `linear-gradient(90deg, ${getStatusColor(selectedDeliveryForView.status)}, ${alpha(getStatusColor(selectedDeliveryForView.status), 0.8)})`,
                            },
                          }}
                        />
                      </Box>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                        {selectedDeliveryForView.status === 'Completed' ? '100%' : 
                         selectedDeliveryForView.status === 'InProgress' ? '50%' : '25%'}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Paper elevation={0} sx={{ p: 2, borderRadius: 2, height: '100%' }}>
                    <Stack spacing={1}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Fuel Details
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LocalGasStationIcon sx={{ color: theme.palette.primary.main }} />
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          {selectedDeliveryForView.fuelType}
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        Quantity: {selectedDeliveryForView.quantity}
                      </Typography>
                    </Stack>
                  </Paper>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Paper elevation={0} sx={{ p: 2, borderRadius: 2, height: '100%' }}>
                    <Stack spacing={1}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Location
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LocationOnIcon sx={{ color: theme.palette.primary.main }} />
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          {selectedDeliveryForView.currentLocation?.name || 'Location not set'}
                        </Typography>
                      </Box>
                      {selectedDeliveryForView.currentLocation && (
                        <Typography variant="body2" color="text.secondary">
                          Coordinates: {selectedDeliveryForView.currentLocation.latitude.toFixed(4)}, {selectedDeliveryForView.currentLocation.longitude.toFixed(4)}
                        </Typography>
                      )}
                    </Stack>
                  </Paper>
                </Grid>

                <Grid item xs={12}>
                  <Paper elevation={0} sx={{ p: 2, borderRadius: 2 }}>
                    <Stack spacing={1}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Delivery Schedule
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <AccessTimeIcon sx={{ color: theme.palette.primary.main }} />
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          {new Date(selectedDeliveryForView.deliveryTime).toLocaleString(undefined, {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        {selectedDeliveryForView.status === 'Scheduled' ? 'Scheduled for delivery' :
                         selectedDeliveryForView.status === 'InProgress' ? 'Currently in transit' :
                         'Delivery completed'}
                      </Typography>
                    </Stack>
                  </Paper>
                </Grid>
              </Grid>
            </DialogContent>

            <DialogActions 
              sx={{ 
                p: 3,
                gap: 1,
                bgcolor: alpha(theme.palette.background.default, 0.5),
                backdropFilter: 'blur(8px)',
              }}
            >
              <Button
                variant="outlined"
                startIcon={<LocationOnIcon />}
                onClick={() => {
                  handleVesselClick(selectedDeliveryForView);
                  setSelectedDeliveryForView(null);
                }}
                sx={{
                  borderRadius: 2,
                  px: 2,
                  '&:hover': {
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                  }
                }}
              >
                Track Location
              </Button>
              <Button
                variant="outlined"
                startIcon={<EditIcon />}
                onClick={() => {
                  handleEditClick(selectedDeliveryForView);
                  setSelectedDeliveryForView(null);
                }}
                sx={{
                  borderRadius: 2,
                  px: 2,
                  '&:hover': {
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                  }
                }}
              >
                Edit Details
              </Button>
              <Button
                variant="contained"
                color="error"
                startIcon={<DeleteIcon />}
                onClick={() => {
                  handleDeleteClick(selectedDeliveryForView);
                  setSelectedDeliveryForView(null);
                }}
                sx={{
                  borderRadius: 2,
                  px: 2,
                  boxShadow: `0 4px 12px ${alpha(theme.palette.error.main, 0.25)}`,
                  '&:hover': {
                    boxShadow: `0 6px 16px ${alpha(theme.palette.error.main, 0.35)}`,
                  }
                }}
              >
                Delete
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      <Dialog
        open={formOpen}
        onClose={() => setFormOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: theme.shadows[8],
          }
        }}
      >
        <Box sx={{ 
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '120px',
            background: `linear-gradient(to bottom right, ${alpha(theme.palette.primary.main, 0.15)}, ${alpha(theme.palette.primary.main, 0.05)})`,
            borderTopLeftRadius: '12px',
            borderTopRightRadius: '12px',
          }
        }}>
          <DialogTitle sx={{ 
            pt: 3,
            pb: 3,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            position: 'relative',
          }}>
            <Box
              sx={{
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                borderRadius: 2,
                p: 1.5,
                backdropFilter: 'blur(8px)',
              }}
            >
              {formMode === 'add' ? (
                <AddIcon sx={{ fontSize: 28, color: theme.palette.primary.main }} />
              ) : (
                <EditIcon sx={{ fontSize: 28, color: theme.palette.primary.main }} />
              )}
            </Box>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {formMode === 'add' ? 'New Delivery' : 'Edit Delivery'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {formMode === 'add' ? 'Create a new delivery' : 'Modify existing delivery details'}
              </Typography>
            </Box>
            <IconButton 
              onClick={() => setFormOpen(false)}
              sx={{ 
                position: 'absolute',
                top: 16,
                right: 16,
                bgcolor: 'background.paper',
                boxShadow: theme.shadows[2],
                '&:hover': { transform: 'scale(1.1)' },
              }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </DialogTitle>
        </Box>

        <DeliveryForm
          open={formOpen}
          onClose={() => setFormOpen(false)}
          onSubmit={handleFormSubmit}
          mode={formMode}
          delivery={selectedDelivery}
        />
      </Dialog>

      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        maxWidth="xs"
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: theme.shadows[8],
          }
        }}
      >
        <Box sx={{ 
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '100px',
            background: `linear-gradient(to bottom right, ${alpha(theme.palette.error.main, 0.15)}, ${alpha(theme.palette.error.main, 0.05)})`,
            borderTopLeftRadius: '12px',
            borderTopRightRadius: '12px',
          }
        }}>
          <DialogTitle sx={{ 
            pt: 3,
            pb: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            position: 'relative',
          }}>
            <Box
              sx={{
                bgcolor: alpha(theme.palette.error.main, 0.1),
                borderRadius: 2,
                p: 1.5,
                backdropFilter: 'blur(8px)',
              }}
            >
              <DeleteIcon sx={{ fontSize: 28, color: theme.palette.error.main }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Delete Delivery
              </Typography>
              <Typography variant="body2" color="text.secondary">
                This action cannot be undone
              </Typography>
            </Box>
          </DialogTitle>
        </Box>

        <DialogContent sx={{ pt: 2, pb: 3 }}>
          <Alert severity="warning" sx={{ mb: 2 }}>
            Are you sure you want to delete the delivery for <strong>{selectedDelivery?.vesselName}</strong>?
            All associated data will be permanently removed.
          </Alert>
          <Typography variant="body2" color="text.secondary">
            Please confirm that you want to delete this delivery. This action is permanent and cannot be reversed.
          </Typography>
        </DialogContent>

        <DialogActions sx={{ p: 2.5, gap: 1 }}>
          <Button 
            variant="outlined"
            onClick={() => setDeleteDialogOpen(false)}
            sx={{ 
              borderRadius: 2,
              px: 3,
              color: theme.palette.text.primary,
              borderColor: alpha(theme.palette.divider, 0.5),
              '&:hover': {
                bgcolor: alpha(theme.palette.divider, 0.1),
                borderColor: theme.palette.divider,
              }
            }}
          >
            Cancel
          </Button>
          <Button 
            variant="contained" 
            color="error"
            onClick={handleDelete}
            startIcon={<DeleteIcon />}
            sx={{
              borderRadius: 2,
              px: 3,
              boxShadow: `0 4px 12px ${alpha(theme.palette.error.main, 0.25)}`,
              '&:hover': {
                boxShadow: `0 6px 16px ${alpha(theme.palette.error.main, 0.35)}`,
              }
            }}
          >
            Delete Delivery
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}; 