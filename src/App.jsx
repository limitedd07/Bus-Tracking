import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import UserDashboard from './pages/UserDashboard';
import ConductorDashboard from './pages/ConductorDashboard';
import AuthorityDashboard from './pages/AuthorityDashboard';
import { AppBar, Toolbar, Button, Typography } from '@mui/material';

function App() {
  return (
    <BrowserRouter>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>Bus Tracker</Link>
          </Typography>
          <Button color="inherit" component={Link} to="/user">User</Button>
          <Button color="inherit" component={Link} to="/conductor">Conductor</Button>
          <Button color="inherit" component={Link} to="/authority">Authority</Button>
        </Toolbar>
      </AppBar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/conductor" element={<ConductorDashboard />} />
        <Route path="/authority" element={<AuthorityDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
