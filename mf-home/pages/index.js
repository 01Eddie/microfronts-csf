import MisPacientesModule from "@/modules/MisPacientes/MisPacientesModule";

const Home = (props) => {
  return (
    <>
      <MisPacientesModule />
    </>
  );
};

Home.getInitialProps = async () => {
  return {
    ssr: "HOLA SSR",
  };
};

export default Home;
