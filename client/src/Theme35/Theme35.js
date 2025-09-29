import React from "react";
import { Page, Main } from "./style";

import Theme35NavBar from "./Theme35NavBar";
import Theme35Home from "./Theme35Home";
import Theme35Footer from "./Them35Footer";

const Theme35 = () => {
  return (
    <Page>
      <Theme35NavBar />
      <Main>
        <Theme35Home />
      </Main>
      <Theme35Footer />
    </Page>
  );
};

export default Theme35;
