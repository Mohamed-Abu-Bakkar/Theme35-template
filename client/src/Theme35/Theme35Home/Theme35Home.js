import React from "react";
import { PageWrapper, SectionWrapper } from "./style";

import Theme35Hero from "./Theme35Hero";
import Theme35About from "./Theme35About";
import Theme35Vision from "./Theme35Vision";
import Theme35Testimonials from "./Theme35Testimonials";
import Theme35Contact from "./Theme35Contact";

const Theme35Home = () => {
  return (
    <PageWrapper>
      <SectionWrapper>
        <Theme35Hero />
      </SectionWrapper>

      <SectionWrapper>
        <Theme35About />
      </SectionWrapper>

      <SectionWrapper>
        <Theme35Vision />
      </SectionWrapper>

      <SectionWrapper>
        <Theme35Testimonials />
      </SectionWrapper>

      <SectionWrapper>
        <Theme35Contact />
      </SectionWrapper>
    </PageWrapper>
  );
};

export default Theme35Home;
