import AccordionGroup from "@mui/joy/AccordionGroup";
import Accordion from "@mui/joy/Accordion";
import AccordionDetails from "@mui/joy/AccordionDetails";
import AccordionSummary from "@mui/joy/AccordionSummary";
import { FAQS } from "../utils/export";
import "./comp.css";

export default function FAQ() {
  return (
    <>
      <h1
        style={{
          fontSize: "clamp(1rem, 5vw, 3rem)",
          width: "fit-content",
          margin: "1.5rem auto",
          color: "var(--sec)",
        }}
      >
        Untuk menjawab beberapa pertanyaan
      </h1>
      <AccordionGroup
        sx={{
          "&:hover": {
            backgroundColor: "var(--bg2)",
          },
          backgroundColor: "var(--bg2)",
          width: "90%",
          margin: "auto",
          mb: "3rem",
          borderRadius: "8px"

        }}
      >
        {FAQS.map((accord) => {
          return (
            <Accordion key={accord.details}
              sx={{
                margin: "1rem",
                "&:hover": {
                  backgroundColor: "var(--bg2)",
                },
              }}
            >
              <AccordionSummary
                className="hoverNot"
                sx={{
                  // "&:hover": {
                  //   backgroundColor: "var(--tert)",
                  // },
                  // "&:not(.Mui-selected, [aria-selected=true]):hover": {
                  //   backgroundColor: "var(--tert)",
                  // }
                }}
              >
                {accord.summary}
              </AccordionSummary>
              <AccordionDetails sx={{textAlign: "left"}}>
                {accord.details}
              </AccordionDetails>
            </Accordion>
          );
        })}
      </AccordionGroup>
    </>
  );
}
