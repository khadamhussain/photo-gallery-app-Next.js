'use client';

import Navbar from "@/components/Navbar";
import { Box } from "@mui/material";
import dynamic from "next/dynamic";
const ImageSlider = dynamic(() => import("@/components/ImageSlider"), {
  ssr: false,
  loading: () => (
    <Box
      sx={{
        height: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'grey.200',
      }}
    >
      Loading...
    </Box>
  ),
});

export default function Home() {
  return (
    <Box sx={{ overflow: 'hidden' }}>
      <Navbar />
      <ImageSlider />
    </Box>
  );
}
