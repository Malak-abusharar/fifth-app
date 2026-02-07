import { Outlet } from "react-router";
import Typography from "@mui/material/Typography";

export default function Root() {
  return (
    <div>
      <Typography color="error.main"
      ml={3} variant="h4">MUI</Typography>
      <Outlet />
    </div>
  );
}
