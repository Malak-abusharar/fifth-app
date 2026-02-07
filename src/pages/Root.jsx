import { Outlet } from "react-router";
import Typography from "@mui/material/Typography";

export default function Root() {
  return (
    <div>
      <Typography gutterBottom noWrap component="h4" variant="h4" color="initial">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit dicta
        minima vitae necessitatibus eaque exercitationem sequi, distinctio
        cumque perferendis eos! Exercitationem atque laboriosam eveniet magnam
        enim deleniti natus placeat voluptates.
      </Typography>
      <Typography variant="body1" color="initial">hello</Typography>
      <Outlet />
    </div>
  );
}
