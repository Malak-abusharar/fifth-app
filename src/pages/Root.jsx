import { Outlet } from "react-router";
import Appbar from "component/Appbar";
import Drawerr from "component/Drawerr";
import { Box, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { pink } from "@mui/material/colors";
import { useState } from "react";
const drawerWidth = 240;
export default function Root() {
  const [myMode, setMyMode] = useState(
localStorage.getItem("currentMode") === null
? "dark"
: localStorage.getItem("currentMode") === "light"
? "light"
: "dark"
);
  const darkTheme = createTheme({
    palette: {
      // @ts-ignore
      mode: myMode,
      // @ts-ignore
      myColor: {
        main: "#2196f3",
        contrastText: "#fff",
      },
      primary: { main: pink[500], light: pink[200] },
    },
  });
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div>
        <Appbar drawerWidth={drawerWidth} />
        <Drawerr drawerWidth={drawerWidth} setMyMode={setMyMode} />
        <Box
          component="main"
          sx={{
            ml: `${drawerWidth}px`,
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
