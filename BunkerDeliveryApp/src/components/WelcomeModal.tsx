import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  Stack,
  useTheme,
  alpha,
  Avatar,
  Divider,
} from '@mui/material';
import {
  Code as CodeIcon,
  Person as PersonIcon,
  GitHub as GitHubIcon,
  LinkedIn as LinkedInIcon,
  Email as EmailIcon,
  LocationOn as LocationOnIcon,
  Phone as PhoneIcon,
  DesktopWindows as DesktopWindowsIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';

interface Props {
  open: boolean;
  onClose: () => void;
}

const techStack = [
  'React',
  'TypeScript',
  'Material-UI',
  'Framer Motion',
  '.NET Core 8',
  'C#',
  'Entity Framework',
  'ASP.NET Core',
  'SQL Server',
  'RESTful APIs',
];

export const WelcomeModal: React.FC<Props> = ({ open, onClose }) => {
  const theme = useTheme();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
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
          height: '150px',
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.15)}, ${alpha(theme.palette.primary.dark, 0.05)})`,
          borderTopLeftRadius: '12px',
          borderTopRightRadius: '12px',
        }
      }}>
        <DialogTitle sx={{ pt: 4, pb: 3 }}>
          <Stack spacing={1}>
            <Typography variant="h4" sx={{ fontWeight: 700, position: 'relative' }}>
              Welcome to Bunker Delivery Tracker
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ position: 'relative' }}>
              A modern solution for managing marine fuel deliveries
            </Typography>
          </Stack>
        </DialogTitle>

        <DialogContent>
          <Stack spacing={4}>
            {/* Project Description */}
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <CodeIcon color="primary" />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  About the Project
                </Typography>
              </Box>
              <Typography variant="body1" paragraph>
                This application is designed to streamline the management of marine fuel deliveries, offering real-time tracking, 
                comprehensive delivery management, and detailed analytics. Built with modern technologies, it provides an intuitive 
                interface for monitoring vessel deliveries, fuel distribution, and delivery statuses.
              </Typography>
              
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 1.5, 
                p: 2, 
                borderRadius: 2,
                bgcolor: alpha(theme.palette.warning.main, 0.05),
                border: `1px solid ${alpha(theme.palette.warning.main, 0.1)}`,
                mb: 2
              }}>
                <DesktopWindowsIcon sx={{ color: theme.palette.warning.main }} />
                <Typography variant="body2" color="text.secondary">
                  <Box component="span" sx={{ fontWeight: 600, color: theme.palette.warning.main }}>
                    Desktop Only:
                  </Box>
                  {' '}This application is optimized for desktop use to provide the best experience with maps and detailed analytics.
                </Typography>
              </Box>

              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.secondary' }}>
                  Tech Stack
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ gap: 1 }}>
                  {techStack.map((tech) => (
                    <Chip
                      key={tech}
                      label={tech}
                      size="small"
                      sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: theme.palette.primary.main,
                        fontWeight: 500,
                      }}
                    />
                  ))}
                </Stack>
              </Box>
            </Box>

            <Divider />

            {/* Developer Info */}
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <PersonIcon color="primary" />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  About the Developer
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', gap: 3, alignItems: 'flex-start' }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                    color: theme.palette.primary.main,
                    fontSize: '2rem',
                    fontWeight: 700,
                  }}
                >
                  JY
                </Avatar>
                
                <Stack spacing={2} sx={{ flex: 1 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                      Jake Yunkee
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Full-Stack Developer Specializing in Python and .NET
                    </Typography>
                  </Box>

                  <Typography variant="body2">
                    A versatile Full-Stack Developer with expertise in Python and .NET Core, 
                    experienced in building web applications and automation tools. Skilled in 
                    developing e-commerce solutions, APIs, and web scraping tools, with a focus 
                    on delivering high-quality, scalable applications.
                  </Typography>

                  <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" useFlexGap sx={{ gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <LocationOnIcon fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        Athens, Greece
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <EmailIcon fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        retail.ecom.management@gmail.com
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <PhoneIcon fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        +306981563865
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>
              </Box>
            </Box>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 3, bgcolor: alpha(theme.palette.background.default, 0.5) }}>
          <Button
            variant="contained"
            onClick={onClose}
            sx={{
              borderRadius: 2,
              px: 4,
              py: 1,
              boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.25)}`,
              '&:hover': {
                boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.35)}`,
              }
            }}
          >
            Get Started
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}; 