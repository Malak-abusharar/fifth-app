import { Outlet } from "react-router";
import { AppBar, Avatar, Link, Toolbar, Typography } from '@mui/material';
export default function Root() {
  return (
    <div>
    <AppBar position="static">
        <Toolbar>
          <Link href="/" sx={{ flexGrow: 1 }} color="inherit"
          underline="none">Expenses</Link>
          <Typography variant="body1" color="inherit"
          mr={2}>Malak</Typography>
          <Avatar alt="Remy Sharp" src="./images/user.png" />
        </Toolbar>
      </AppBar>
      <Outlet />
    </div>
  );
}
