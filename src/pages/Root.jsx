import { Outlet } from "react-router";
import Typography from "@mui/material/Typography";
import Button from '@mui/material/Button'
import { AddCircleRounded, MenuRounded} from "@mui/icons-material";
import { IconButton } from '@mui/material';

export default function Root() {
  return (
    <div>
      <Typography 
      color="error.main"
      ml={3} variant="h4">MUI</Typography>
      <Button sx={{display:"flex", mr:"auto", ml:"auto"}}
      endIcon={<AddCircleRounded />} variant="contained" color="success">
        click 
      </Button>
      <IconButton color="success" size="large">
        <MenuRounded fontSize="inherit"/>
      </IconButton>
      <Outlet />
    </div>
  );
}
