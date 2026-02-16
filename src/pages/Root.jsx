import { Outlet } from "react-router";
import Appbar from "component/Appbar";
import Drawerr from "component/Drawerr";
import { Box, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { useState } from "react";
import React from "react";
import getDesignTokens from "styles/Theme";
const drawerWidth = 240;
export default function Root() {
  const [mode, setMyMode] = useState(
    localStorage.getItem("currentMode") === null
      ? "dark"
      : localStorage.getItem("currentMode") === "light"
        ? "light"
        : "dark",
  );
  const Theme = React.useMemo(() => 
    createTheme(getDesignTokens(mode)), [mode])
  const [Display, setDisplay] = useState("none");
  const [typeDrawer, setTypeDrawer] = useState("permanent");
  const showDrawer = () => {
      setTypeDrawer("temporary")
      setDisplay("block")
  }
  const hideDrawer = () => {
      setTypeDrawer("permanent")
        setDisplay("none")
  }
  
  return (
    <ThemeProvider  theme={Theme}>
      <CssBaseline />
      <div>
        <Appbar
          drawerWidth={drawerWidth}
          showDrawer={showDrawer}        />
        <Drawerr
          drawerWidth={drawerWidth}
          setMyMode={setMyMode}
          Display={Display}
          typeDrawer={typeDrawer}
          hideDrawer={hideDrawer}       />
        <Box
          component="main"
          sx={{
            ml: { sm: `${drawerWidth}px` },
            display: "flex",
            mt: "50px",
            justifyContent: "center",
          }}
        >
          <Outlet />
        </Box>
      </div>
    </ThemeProvider>
  );
}
