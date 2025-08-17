import React, { useState, useContext } from "react";
import { 
  List, 
  ListItem, 
  TextField, 
  Typography, 
  Box, 
  Button,
  Paper
} from "@mui/material";
import { watchlist } from "../data/data";
import GeneralContext from "./GeneralContext";

const WatchListItem = ({ stock }) => {
  const [showActions, setShowActions] = useState(false);
  const { openBuyWindow } = useContext(GeneralContext);
  
  const handleBuyClick = () => {
    console.log("Opening buy window for:", stock.name);
    openBuyWindow(stock.name);
  };
  
  return (
    <ListItem
      sx={{
        borderBottom: '1px solid #f1f1f1',
        '&:hover': {
          backgroundColor: '#f5f5f5',
          cursor: 'pointer'
        }
      }}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
        <Typography variant="body2" sx={{ fontWeight: 500, color: '#333', minWidth: '80px' }}>
          {stock.name}
        </Typography>
        
        <Typography variant="body2" sx={{ color: '#666', minWidth: '80px', textAlign: 'right' }}>
          ₹{stock.price}
        </Typography>
        
        <Typography 
          variant="body2" 
          sx={{ 
            color: stock.isDown ? '#e53e3e' : '#38a169',
            fontWeight: 500,
            minWidth: '60px',
            textAlign: 'right'
          }}
        >
          {stock.percent}
        </Typography>
        
        {showActions && (
          <Box sx={{ display: 'flex', gap: 1, ml: 2 }}>
            <Button 
              size="small" 
              variant="contained" 
              color="primary"
              sx={{ minWidth: '50px', fontSize: '0.7rem' }}
              onClick={handleBuyClick}
            >
              Buy
            </Button>
            <Button 
              size="small" 
              variant="contained" 
              color="error"
              sx={{ minWidth: '50px', fontSize: '0.7rem' }}
            >
              Sell
            </Button>
          </Box>
        )}
      </Box>
    </ListItem>
  );
};
const WatchList = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <Paper 
      elevation={2}
      sx={{ 
        flexBasis: '32%', 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        overflow: 'hidden'
      }}
    >
      <Box sx={{ p: 2, borderBottom: '1px solid #f1f1f1' }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{
            '& .MuiOutlinedInput-root': {
              fontSize: '0.9rem',
              '& fieldset': {
                border: 'none'
              }
            }
          }}
        />
        <Typography 
          variant="caption" 
          sx={{ 
            color: '#999', 
            float: 'right', 
            mt: 1 
          }}
        >
          {watchlist.length} / 50
        </Typography>
      </Box>

      <List sx={{ flex: 1, overflow: 'auto', p: 0 }}>
        {watchlist
          .filter(stock => 
            stock.name.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .map((stock, index) => (
            <WatchListItem stock={stock} key={index} />
          ))}
      </List>
    </Paper>
  );
};

export default WatchList;
