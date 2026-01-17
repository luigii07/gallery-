import { Outlet } from "react-router";
import Container from "../components/container";
import MainHeader from "../components/main-header";
import MainContent from "../components/main-content";

export default function MainLayout() {
  return (
    <Container>
      <MainHeader />

      <MainContent>
        <Outlet />
      </MainContent>
    </Container>
  );
}
