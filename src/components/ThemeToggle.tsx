import { useContext } from "react";
import { Switch, FormControlLabel } from "@mui/material";
import { ThemeContext } from "../App";

const ThemeToggle = () => {
  const { mode, toggleTheme } = useContext(ThemeContext);

  return (
    <FormControlLabel
      control={<Switch checked={mode === "dark"} onChange={toggleTheme} />}
      label={mode === "dark" ? "Dark" : "Light"}
    />
  );
};

export default ThemeToggle;
