import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, TextField, Button, Typography, Alert } from '@mui/material';
import { useTranslation } from 'react-i18next';

const LoginPage = () => {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!name.trim()) {
      setError(true);
      return;
    }
    
    localStorage.setItem('userName', name.trim());
    navigate('/dashboard');
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        p: 3,
      }}
    >
      <Box sx={{ width: 400, maxWidth: '100%', textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>
          {t('welcome')}
        </Typography>
        <TextField
          fullWidth
          label={t('name')}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError(false);
          }}
          margin="normal"
          error={error}
          helperText={error ? t('enterName') : ''}
        />
        {error && (
          <Alert severity="error" sx={{ mt: 1 }}>
            {t('enterName')}
          </Alert>
        )}
        <Button
          fullWidth
          variant="contained"
          onClick={handleSubmit}
          sx={{ mt: 2 }}
        >
          {t('login')}
        </Button>
      </Box>
    </Box>
  );
};

export default LoginPage;