import { Outlet } from "react-router";
import Appbar from "component/Appbar";
import Drawerr from "component/Drawerr";
import { Box, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { green } from "@mui/material/colors";
import { useState } from "react";
const drawerWidth = 240;
export default function Root() {
  const [mode, setMyMode] = useState(
    localStorage.getItem("currentMode") === null
      ? "dark"
      : localStorage.getItem("currentMode") === "light"
        ? "light"
        : "dark",
  );
  const darkTheme = createTheme({
    palette: {
      // @ts-ignore
      mode,
      ...(mode === "light"
        ? {
            // palette values for Light mode
            malak: {
              main: "#2196f3",
            },
          }
        : {
            // palette values for dark mode
            malak: {
              main: green[500],
            },
          }),
    },
  });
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
    <ThemeProvider theme={darkTheme}>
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
