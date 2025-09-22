import { useTranslation } from "react-i18next";
import { Button, Box } from "@mui/material";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  return (
    <Box sx={{ display: "flex", gap: 1 }}>
      <Button
        size="small"
        variant={i18n.language === "en" ? "contained" : "outlined"}
        onClick={() => i18n.changeLanguage("en")}
      >
        EN
      </Button>
      <Button
        size="small"
        variant={i18n.language === "fa" ? "contained" : "outlined"}
        onClick={() => i18n.changeLanguage("fa")}
      >
        FA
      </Button>
    </Box>
  );
};

export default LanguageSwitcher;
