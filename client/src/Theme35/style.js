import styled from "styled-components";

/* Global Page Layout */
export const Page = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
  background: #ffffff;
  overflow-x: hidden;
`;

/* Main Content pushes Footer down */
export const Main = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
`;
