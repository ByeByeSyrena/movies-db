import React from "react";
import CountdownText from "./CountdownText";
import Container from "@mui/material/Container";
import CountdownVideo from "./CountdownVideo";
import MapView from "./MapView";

const About: React.FC = () => {
  return (
    <Container sx={{ py: 8 }} maxWidth="lg">
      <CountdownText />
      <CountdownVideo />
      <MapView />
    </Container>
  );
};

export default About;
