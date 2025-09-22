import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Avatar,
  Divider,
} from "@mui/material";
import type { WeatherData } from "../index.ts";
import { useTranslation } from "react-i18next";

interface Props {
  data: WeatherData | null;
  isLoading: boolean;
}

const WeatherCard = ({ data, isLoading }: Props) => {
  const { t } = useTranslation();

  if (isLoading || !data) {
    return (
      <Card sx={{ minWidth: 275, p: 3, textAlign: "center" }}>
        <Typography variant="h6">{t("loading")}</Typography>
      </Card>
    );
  }

  return (
    <Card sx={{ minWidth: 275 }}>
      <CardContent>
        {/* Main Layout - استفاده از Box به جای Grid تو در تو */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 3,
            alignItems: "flex-start",
          }}
        >
          {/* Left side - Weather Icon and Temp */}
          <Box
            sx={{
              flex: { xs: "none", md: 1 },
              textAlign: "center",
              minWidth: { xs: "100%", md: "auto" },
            }}
          >
            <Avatar
              src={data.current.condition.icon}
              alt={data.current.condition.text}
              sx={{ width: 80, height: 80, mx: "auto", mb: 2 }}
            />
            <Typography variant="h3" gutterBottom>
              {data.current.temp_c}°
            </Typography>
            <Typography variant="h6" color="text.secondary">
              {data.location.name}, {data.location.country}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {data.current.condition.text}
            </Typography>
          </Box>

          {/* Divider for mobile */}
          <Divider
            orientation="vertical"
            flexItem
            sx={{ display: { xs: "none", md: "block" }, mx: 2 }}
          />

          {/* Right side - Weather Details */}
          <Box
            sx={{
              flex: { xs: "none", md: 2 },
              width: { xs: "100%", md: "auto" },
            }}
          >
            <Grid container spacing={2}>
              <Grid item xs={6} sm={4}>
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  gutterBottom
                >
                  {t("humidity")}
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {data.current.humidity}%
                </Typography>
              </Grid>
              <Grid item xs={6} sm={4}>
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  gutterBottom
                >
                  {t("wind")}
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {data.current.wind_kph} kph
                </Typography>
              </Grid>
              <Grid item xs={6} sm={4}>
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  gutterBottom
                >
                  {t("pressure")}
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {data.current.pressure_mb} mb
                </Typography>
              </Grid>
              <Grid item xs={6} sm={4}>
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  gutterBottom
                >
                  {t("visibility")}
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {data.current.vis_km} km
                </Typography>
              </Grid>
              <Grid item xs={6} sm={4}>
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  gutterBottom
                >
                  {t("feelsLike")}
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {data.current.feelslike_c}°C
                </Typography>
              </Grid>
              <Grid item xs={6} sm={4}>
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  gutterBottom
                >
                  UV Index
                </Typography>
                <Typography variant="h6" fontWeight="bold">
                  {data.current.uv}
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default WeatherCard;
