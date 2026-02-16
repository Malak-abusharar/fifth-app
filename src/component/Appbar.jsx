import {
  AppBar,
  Avatar,
  IconButton,
  Link,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
export default function Appbar({showDrawer , drawerWidth}) {
  return (
  <AppBar position="static" sx={{ width: {sm:`calc(100% - ${drawerWidth}px)`}, 
  ml: {xs: 0, sm:`${drawerWidth}px`} }} >
        <Toolbar>
          <IconButton sx={{display:{sm:"none"}, color:"inherit", mr:"10px" }}
          onClick={() => {
          showDrawer()
          }
          }
          ><MenuIcon/></IconButton>
          <Link href="/" sx={{ flexGrow: 1 }} color="inherit" underline="none">
            Expenses
          </Link>
          <Typography variant="body1" color="inherit" mr={2}>
            Malak
          </Typography>
          <Avatar alt="Remy Sharp" src="./images/user.png" />
        </Toolbar>
      </AppBar>
  )
}
