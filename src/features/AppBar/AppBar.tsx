import React, { useContext } from "react";
import { LiveTvOutlined } from "@mui/icons-material";
import { Toolbar, Link, AppBar, Button, Box } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

import Typography from "@mui/material/Typography";
import { anonymousUser, AuthContext } from "../../redux/AuthContext";

interface AuthSectionProps {
  onLogin(): void;
  onLogout(): void;
}

interface AuthHeaderProps {
  onLogin(): void;
  onLogout(): void;
}

const Bar: React.FC<AuthHeaderProps> = ({ onLogin, onLogout }) => {
  return (
    <AppBar position="static">
      <Toolbar>
        <LiveTvOutlined sx={{ mr: 2 }} />
        <Typography variant="h6" color="inherit" noWrap>
          The Movies DB
        </Typography>
        <Box sx={{ flexGrow: 1 }}>
          <nav>
            <HeaderLink to="/">Home</HeaderLink>
            <HeaderLink to="/about">About</HeaderLink>
            <HeaderLink to="/movies">Movies</HeaderLink>
          </nav>
        </Box>
        <AuthSection onLogin={onLogin} onLogout={onLogout} />
      </Toolbar>
    </AppBar>
  );
};

function HeaderLink({ children, to }: { to: string; children: React.ReactNode }) {
  return (
    <Link component={RouterLink} to={to} variant="button" color="inherit" sx={{ my: 1, mx: 1.5 }}>
      {children}
    </Link>
  );
}

function AuthSection({ onLogin, onLogout }: AuthSectionProps) {
  const auth = useContext(AuthContext);
  const loggedIn = auth.user !== anonymousUser;

  if (loggedIn) {
    return (
      <>
        <Typography>Hello, {auth.user.name}!</Typography>
        <Button color="inherit" variant="outlined" sx={{ ml: 1.5 }} onClick={onLogout}>
          Log out
        </Button>
      </>
    );
  }
  return (
    <Button color="inherit" variant="outlined" onClick={onLogin}>
      Log in
    </Button>
  );
}

export default Bar;
