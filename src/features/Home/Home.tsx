import React, { useContext } from "react";
import Typography from "@mui/material/Typography";
import { Box, Container, Stack, Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { anonymousUser, AuthContext } from "../../redux/AuthContext";

function Copyright() {
  return (
    <Typography variant="body2" color="text.secondary" align="center">
      {"Copyright © "}
      The Movies DB {new Date().getFullYear()}
    </Typography>
  );
}

const Home: React.FC = () => {
  const auth = useContext(AuthContext);
  const loggedIn = auth.user !== anonymousUser;

  const greeting = loggedIn
    ? `${auth.user.name} explore movies today with us!`
    : "Explore movies today with us!";

  return (
    <Box sx={{ bgcolor: "background.paper", pt: 8, pb: 6 }}>
      <Container maxWidth="sm">
        <Typography component="h1" variant="h2" align="center" color="text.primary" gutterBottom>
          Welcome
        </Typography>
        <Typography variant="h5" align="center" color="text.secondary" paragraph>
          {greeting}
        </Typography>
        <Stack sx={{ pt: 4 }} direction="row" spacing={2} justifyContent="center">
          <Button component={RouterLink} to="/movies" variant="contained" color="secondary">
            Explore
          </Button>
        </Stack>
      </Container>
      <Box
        sx={{
          pt: 4,
          mt: 8,
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
        }}
      >
        <Container maxWidth="sm">
          <Copyright />
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
