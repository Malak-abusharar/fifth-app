import { Outlet } from "react-router";
import Typography from "@mui/material/Typography";
import Button from '@mui/material/Button'
import { AppBar, Link, Toolbar } from '@mui/material';
export default function Root() {
  return (
    <div>
    <AppBar position="static">
        <Toolbar>
          <Link href="/" sx={{ flexGrow: 1 }} color="inherit"
          underline="none">Expenses</Link>
          {/* <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Expenses
          </Typography> */}
          <Button color="inherit">Login</Button>
        </Toolbar>
      </AppBar>
      <Outlet />
    </div>
  );
}
