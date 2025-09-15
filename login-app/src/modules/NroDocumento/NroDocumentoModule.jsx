import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import api from "@/common/lib/api";
import { Button } from "@mui/material";
import Layout from "@/components/layout/Layout";

const MfAtencion = dynamic(() => import("mfAtencion/pages/index"), { ssr: false });

NroDocumentoModule.getInitialProps = async (ctx) => {
  const props1 = await MfAtencion.getInitialProps?.(ctx);

  return {
    props1,
  };
};

export default function NroDocumentoModule({ props1 }) {
  const [data, setData] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      router.push("/login");
      return;
    }

    api.get("/TestFrontEnd/protegido")
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.error(err);
        localStorage.removeItem("authToken");
        router.push("/Login");
      });
  }, []);

  return (
    <>
      {data ? (
        <>
          <Layout>
            <MfAtencion {...props1} />
          </Layout>
        </>
      ) : (
        <>
          <p>Para ver el contenido necesitas iniciar sesion</p>
          <Button onClick={() => router.push("/Login")}>Ir al login</Button>
        </>
      )}
    </>
  );
}