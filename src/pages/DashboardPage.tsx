import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Box, Typography, Button, TextField, Grid, Alert } from "@mui/material";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../components/LanguageSwitcher";
import ThemeToggle from "../components/ThemeToggle";
import WeatherCard from "../components/WeatherCard";
import type { WeatherData } from "../index.ts";

const DashboardPage = () => {
  const { t } = useTranslation();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [city, setCity] = useState("Tehran");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const userName = localStorage.getItem("userName") || "User";

  const API_KEY = "2665889fdcdc474ca1b175340252209";

  const fetchWeather = async (cityName: string) => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get<WeatherData>(
        `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${cityName}`
      );
      setWeather(response.data);
    } catch (err) {
      setError("خطا در دریافت اطلاعات آب و هوا");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSearch = () => {
    if (city.trim()) {
      fetchWeather(city.trim());
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userName");
    navigate("/");
  };

  return (
    <Box sx={{ p: 3, maxWidth: "1200px", mx: "auto" }}>
      <Grid
        container
        spacing={2}
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 3 }}
      >
        <Grid item xs>
          <Typography variant="h4">
            {t("welcome")}, {userName}
          </Typography>
        </Grid>
        <Grid item>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <LanguageSwitcher />
            <ThemeToggle />
            <Button variant="outlined" onClick={handleLogout}>
              {t("logout")}
            </Button>
          </Box>
        </Grid>
      </Grid>

      {/* Search */}
      <Box sx={{ mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label={t("searchCity")}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Button
              variant="contained"
              onClick={handleSearch}
              fullWidth
              sx={{ height: "56px" }}
            >
              {t("searchCity")}
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Weather Card */}
      <WeatherCard data={weather} isLoading={loading} />
    </Box>
  );
};

export default DashboardPage;
