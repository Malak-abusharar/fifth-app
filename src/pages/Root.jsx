import { Outlet } from "react-router";
import Appbar from "component/Appbar";
import Drawerr from "component/Drawerr";
import { Box } from "@mui/material";
const drawerWidth = 240;
export default function Root() {
  return (
    <div>
    <Appbar drawerWidth={drawerWidth}/>
  <Drawerr drawerWidth={drawerWidth}/>
    <Box
    sx={{ml:`${drawerWidth}px`, display:"flex", mt:"50px",
     justifyContent:"center"}}>
        <Outlet />
    </Box>
    </div>
  );
}
