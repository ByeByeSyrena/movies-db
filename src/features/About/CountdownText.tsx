import { Typography } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";

const CountdownText: React.FC = () => {
  const [countdown, setCountdown] = useState(9);
  const intervalRef = useRef<any>();

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCountdown((value) => value - 1);
    }, 1000);

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [countdown]);

  useEffect(() => {
    if (countdown === 0) {
      clearInterval(intervalRef.current);
    }
  });

  return (
    <Typography variant="h5" align="center">
      Coming soon: {countdown}
    </Typography>
  );
};

export default CountdownText;
