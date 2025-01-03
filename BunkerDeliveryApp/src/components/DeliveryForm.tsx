import React, { useState, useEffect } from 'react';
import {
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  MenuItem,
  Box,
  Typography,
  alpha,
  useTheme,
  Stack,
  Divider,
  Paper,
  InputAdornment,
} from '@mui/material';
import {
  LocalGasStation as LocalGasStationIcon,
  LocationOn as LocationOnIcon,
  AccessTime as AccessTimeIcon,
  DirectionsBoat as DirectionsBoatIcon,
} from '@mui/icons-material';
import { format } from 'date-fns';

interface DeliveryLocation {
  name: string;
  latitude: number;
  longitude: number;
  type: 'Port' | 'Sea';
}

interface DeliveryData {
  id?: number;
  vesselName: string;
  fuelType: string;
  quantity: string;
  status: 'Scheduled' | 'InProgress' | 'Completed';
  deliveryTime: Date;
  currentLocation: DeliveryLocation;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: DeliveryData) => void;
  mode: 'add' | 'edit';
  delivery?: DeliveryData;
}

export const DeliveryForm: React.FC<Props> = ({ open, onClose, onSubmit, mode, delivery }) => {
  const theme = useTheme();
  const [formData, setFormData] = useState<DeliveryData>({
    vesselName: '',
    fuelType: '',
    quantity: '',
    status: 'Scheduled',
    deliveryTime: new Date(),
    currentLocation: {
      name: '',
      latitude: 0,
      longitude: 0,
      type: 'Port',
    },
  });

  useEffect(() => {
    if (delivery && mode === 'edit') {
      setFormData({
        ...delivery,
        deliveryTime: new Date(delivery.deliveryTime),
      });
    }
  }, [delivery, mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field: string, value: any) => {
    if (field.startsWith('location.')) {
      const locationField = field.split('.')[1] as keyof DeliveryLocation;
      setFormData(prev => ({
        ...prev,
        currentLocation: {
          ...prev.currentLocation,
          [locationField]: value,
        },
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const formatDateForInput = (date: Date) => {
    return format(date, "yyyy-MM-dd'T'HH:mm");
  };

  return (
    <>
      <DialogContent sx={{ p: 3 }}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            {/* Vessel Information */}
            <Grid item xs={12}>
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 3,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.primary.main, 0.03),
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                }}
              >
                <Stack spacing={2.5}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                      sx={{
                        p: 1,
                        borderRadius: 1.5,
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                      }}
                    >
                      <DirectionsBoatIcon sx={{ color: theme.palette.primary.main }} />
                    </Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Vessel Information
                    </Typography>
                  </Box>
                  <TextField
                    fullWidth
                    label="Vessel Name"
                    value={formData.vesselName}
                    onChange={(e) => handleChange('vesselName', e.target.value)}
                    required
                    sx={{ 
                      bgcolor: 'background.paper',
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      }
                    }}
                  />
                  <TextField
                    select
                    fullWidth
                    label="Status"
                    value={formData.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                    required
                    sx={{ 
                      bgcolor: 'background.paper',
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      }
                    }}
                  >
                    <MenuItem value="Scheduled">Scheduled</MenuItem>
                    <MenuItem value="InProgress">In Progress</MenuItem>
                    <MenuItem value="Completed">Completed</MenuItem>
                  </TextField>
                </Stack>
              </Paper>
            </Grid>

            {/* Fuel Details */}
            <Grid item xs={12}>
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 3,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.warning.main, 0.03),
                  border: `1px solid ${alpha(theme.palette.warning.main, 0.1)}`,
                }}
              >
                <Stack spacing={2.5}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                      sx={{
                        p: 1,
                        borderRadius: 1.5,
                        bgcolor: alpha(theme.palette.warning.main, 0.1),
                      }}
                    >
                      <LocalGasStationIcon sx={{ color: theme.palette.warning.main }} />
                    </Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Fuel Details
                    </Typography>
                  </Box>
                  <TextField
                    select
                    fullWidth
                    label="Fuel Type"
                    value={formData.fuelType}
                    onChange={(e) => handleChange('fuelType', e.target.value)}
                    required
                    sx={{ 
                      bgcolor: 'background.paper',
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      }
                    }}
                  >
                    <MenuItem value="MGO">MGO</MenuItem>
                    <MenuItem value="VLSFO">VLSFO</MenuItem>
                    <MenuItem value="HSFO">HSFO</MenuItem>
                    <MenuItem value="ULSFO">ULSFO</MenuItem>
                  </TextField>
                  <TextField
                    fullWidth
                    label="Quantity"
                    value={formData.quantity}
                    onChange={(e) => handleChange('quantity', e.target.value)}
                    required
                    type="number"
                    InputProps={{
                      endAdornment: <InputAdornment position="end">MT</InputAdornment>,
                    }}
                    sx={{ 
                      bgcolor: 'background.paper',
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      }
                    }}
                  />
                </Stack>
              </Paper>
            </Grid>

            {/* Location Details */}
            <Grid item xs={12}>
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 3,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.success.main, 0.03),
                  border: `1px solid ${alpha(theme.palette.success.main, 0.1)}`,
                }}
              >
                <Stack spacing={2.5}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                      sx={{
                        p: 1,
                        borderRadius: 1.5,
                        bgcolor: alpha(theme.palette.success.main, 0.1),
                      }}
                    >
                      <LocationOnIcon sx={{ color: theme.palette.success.main }} />
                    </Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Location Details
                    </Typography>
                  </Box>
                  <TextField
                    select
                    fullWidth
                    label="Location Type"
                    value={formData.currentLocation.type}
                    onChange={(e) => handleChange('location.type', e.target.value)}
                    required
                    sx={{ 
                      bgcolor: 'background.paper',
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      }
                    }}
                  >
                    <MenuItem value="Port">Port</MenuItem>
                    <MenuItem value="Sea">Sea</MenuItem>
                  </TextField>
                  <TextField
                    fullWidth
                    label="Location Name"
                    value={formData.currentLocation.name}
                    onChange={(e) => handleChange('location.name', e.target.value)}
                    required
                    sx={{ 
                      bgcolor: 'background.paper',
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      }
                    }}
                  />
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        label="Latitude"
                        value={formData.currentLocation.latitude}
                        onChange={(e) => handleChange('location.latitude', parseFloat(e.target.value) || 0)}
                        required
                        type="number"
                        inputProps={{ step: 'any' }}
                        sx={{ 
                          bgcolor: 'background.paper',
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                          }
                        }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        label="Longitude"
                        value={formData.currentLocation.longitude}
                        onChange={(e) => handleChange('location.longitude', parseFloat(e.target.value) || 0)}
                        required
                        type="number"
                        inputProps={{ step: 'any' }}
                        sx={{ 
                          bgcolor: 'background.paper',
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                          }
                        }}
                      />
                    </Grid>
                  </Grid>
                </Stack>
              </Paper>
            </Grid>

            {/* Delivery Schedule */}
            <Grid item xs={12}>
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 3,
                  borderRadius: 2,
                  bgcolor: alpha(theme.palette.info.main, 0.03),
                  border: `1px solid ${alpha(theme.palette.info.main, 0.1)}`,
                }}
              >
                <Stack spacing={2.5}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box
                      sx={{
                        p: 1,
                        borderRadius: 1.5,
                        bgcolor: alpha(theme.palette.info.main, 0.1),
                      }}
                    >
                      <AccessTimeIcon sx={{ color: theme.palette.info.main }} />
                    </Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      Delivery Schedule
                    </Typography>
                  </Box>
                  <TextField
                    fullWidth
                    label="Delivery Time"
                    type="datetime-local"
                    value={formatDateForInput(formData.deliveryTime)}
                    onChange={(e) => handleChange('deliveryTime', new Date(e.target.value))}
                    required
                    InputLabelProps={{ shrink: true }}
                    sx={{ 
                      bgcolor: 'background.paper',
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                      }
                    }}
                  />
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        </form>
      </DialogContent>

      <Divider />
      
      <DialogActions sx={{ p: 3, gap: 1 }}>
        <Button
          variant="outlined"
          onClick={onClose}
          sx={{ 
            borderRadius: 2,
            px: 3,
            py: 1,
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
          onClick={handleSubmit}
          sx={{
            borderRadius: 2,
            px: 3,
            py: 1,
            boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.25)}`,
            '&:hover': {
              boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.35)}`,
            }
          }}
        >
          {mode === 'add' ? 'Create Delivery' : 'Save Changes'}
        </Button>
      </DialogActions>
    </>
  );
}; 