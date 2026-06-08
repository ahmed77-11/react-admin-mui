import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
  useTheme,
} from "@mui/material";
import Header from "../../components/Header.jsx";
import { ExpandMore } from "@mui/icons-material";
import { tokens } from "../../theme.js";

const FAQ = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box m="20px">
      <Header title="FAQ" subtitle="Frequently Asked Questions Page" />
      <Accordion defaultExpanded sx={{ marginBottom: "10px" }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            An Important Question
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab
            corporis culpa esse eum harum impedit labore, laudantium libero
            maxime molestias natus nulla officia perferendis, provident tempora,
            tempore ullam. Architecto, harum?
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion defaultExpanded sx={{ marginBottom: "10px" }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            Another Important Question
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab
            corporis culpa esse eum harum impedit labore, laudantium libero
            maxime molestias natus nulla officia perferendis, provident tempora,
            tempore ullam. Architecto, harum?
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion defaultExpanded sx={{ marginBottom: "10px" }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            Your Favorite Question
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab
            corporis culpa esse eum harum impedit labore, laudantium libero
            maxime molestias natus nulla officia perferendis, provident tempora,
            tempore ullam. Architecto, harum?
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion defaultExpanded sx={{ marginBottom: "10px" }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            Some Random Question
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab
            corporis culpa esse eum harum impedit labore, laudantium libero
            maxime molestias natus nulla officia perferendis, provident tempora,
            tempore ullam. Architecto, harum?
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion defaultExpanded sx={{ marginBottom: "10px" }}>
        <AccordionSummary expandIcon={<ExpandMore />}>
          <Typography color={colors.greenAccent[500]} variant="h5">
            The Final Question
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab
            corporis culpa esse eum harum impedit labore, laudantium libero
            maxime molestias natus nulla officia perferendis, provident tempora,
            tempore ullam. Architecto, harum?
          </Typography>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};

export default FAQ;
