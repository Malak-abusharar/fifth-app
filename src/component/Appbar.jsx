import {
  AppBar,
  Avatar,
  Link,
  Toolbar,
  Typography,
} from "@mui/material";
export default function Appbar({drawerWidth}) {
  return (
  <AppBar position="static" sx={{ width: `calc(100% - ${drawerWidth}px)`, ml: `${drawerWidth}px` }} >
        <Toolbar>
          <Link href="/" sx={{ flexGrow: 1 }} color="inherit" underline="none">
            Expensesssssssssssssssssssssssssssssss
          </Link>
          <Typography variant="body1" color="inherit" mr={2}>
            Malak
          </Typography>
          <Avatar alt="Remy Sharp" src="./images/user.png" />
        </Toolbar>
      </AppBar>
  )
}
