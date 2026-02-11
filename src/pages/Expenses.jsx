import { IconButton, Paper, Typography } from "@mui/material";
import Cancel from '@mui/icons-material/Cancel';
export default function Expenses() {
  return (
    <div>
      <Paper sx={{width:"350px", display:"flex",
        justifyContent:"space-between", mt:"25px",
        pt:"25px",pb:"10px", position:"relative"
      }}>
        <Typography variant="h5"
        sx={{ml:"16px", fontSize:"20px"}}>Book</Typography>
        <Typography variant="h6"
          sx={{mr:"35px", fontWeight:600
            , fontSize:"20px" , opacity:"0.7" 
          }}>100$</Typography>
        <IconButton  sx={{position:"absolute", top:"0", right:"0"}}><Cancel/></IconButton>
      </Paper>
      <Paper sx={{width:"350px", display:"flex",
        justifyContent:"space-between", mt:"25px",
        pt:"25px",pb:"10px", position:"relative"
      }}>
        <Typography variant="h5"
        sx={{ml:"16px", fontSize:"20px"}}>Book</Typography>
        <Typography variant="h6"
          sx={{mr:"35px", fontWeight:600
            , fontSize:"20px" , opacity:"0.7" 
          }}>100$</Typography>
        <IconButton  sx={{position:"absolute", top:"0", right:"0"}}><Cancel/></IconButton>
      </Paper>
      <Paper sx={{width:"350px", display:"flex",
        justifyContent:"space-between", mt:"25px",
        pt:"25px",pb:"10px", position:"relative"
      }}>
        <Typography variant="h5"
        sx={{ml:"16px", fontSize:"20px"}}>Book</Typography>
        <Typography variant="h6"
          sx={{mr:"35px", fontWeight:600
            , fontSize:"20px" , opacity:"0.7" 
          }}>100$</Typography>
        <IconButton  sx={{position:"absolute", top:"0", right:"0"}}><Cancel/></IconButton>
      </Paper>
    </div>
  )
}
