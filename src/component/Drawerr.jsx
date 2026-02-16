import {
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
} from "@mui/material";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import AddBoxIcon from "@mui/icons-material/AddBox";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import TuneIcon from "@mui/icons-material/Tune";
import LogoutIcon from "@mui/icons-material/Logout";
import { useLocation, useNavigate } from "react-router";
import { Brightness4, Brightness7 } from "@mui/icons-material";
export default function Drawerr({hideDrawer, typeDrawer, Display, drawerWidth, setMyMode }) {
  let navigate = useNavigate();
  const theme = useTheme();
  let locate = useLocation();
  console.log(locate.pathname);
  return (
    <Drawer
      sx={{
        display:{xs: Display, sm:"block"},
        width: `${drawerWidth}px`,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: `${drawerWidth}px`,
          boxSizing: "border-box",
        },
      }}
      variant= {typeDrawer}
      anchor="left"
      open={true}
      onClose={() => {
      hideDrawer()
      }
      }
    >
      <List>
        <ListItem disablePadding
        sx={{display:"flex", justifyContent:"center", mb:"12px"}}>
          <IconButton
            color="inherit"
            onClick={() => {
              localStorage.setItem("currentMode",
                theme.palette.mode === "light"? "dark" : "light"
              )
              setMyMode(theme.palette.mode === "light" ? "dark" : "light");
            }}
          >
            {theme.palette.mode === "dark" ? <Brightness7 sx={{color:"yellow"}} /> : <Brightness4 />}
          </IconButton>
        </ListItem>
        <Divider />
        <ListItem disablePadding
        // @ts-ignore
        sx={{bgcolor: locate.pathname === "/"?
         // @ts-ignore
         theme.palette.malak.main : null}}>
          <ListItemButton
            onClick={() => {
              navigate("/");
            }}
          >
            <ListItemIcon>
              <MonetizationOnIcon />
            </ListItemIcon>
            <ListItemText primary="Expenese" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding
        sx={{bgcolor: locate.pathname === "/add"?
         // @ts-ignore
         theme.palette.malak.main : null}}>
          <ListItemButton
            onClick={() => {
              navigate("add");
            }}
          >
            <ListItemIcon>
              <AddBoxIcon />
            </ListItemIcon>
            <ListItemText primary="Add" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <AccountBoxIcon />
            </ListItemIcon>
            <ListItemText primary="Profile" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <TuneIcon />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
}
