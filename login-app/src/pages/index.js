import "reflect-metadata";
// import ExternalPage from "mfHome/pages/index";
// import OtherExternalPage from "mfAtencion/pages/index";
import dynamic from "next/dynamic";

const ExternalPage = dynamic(() => import("mfHome/pages/index"), { ssr: false });
const OtherExternalPage = dynamic(() => import("mfAtencion/pages/index"), { ssr: false });

Page.getInitialProps = async (ctx) => {
  const props1 = await ExternalPage.getInitialProps?.(ctx);
  const props2 = await OtherExternalPage.getInitialProps?.(ctx);

  return {
    props1,
    props2,
  };
  // try {
  //   if (ExternalPage.getInitialProps) {
  //     props1 = await ExternalPage.getInitialProps(ctx);
  //   }
  // } catch (err) {
  //   console.error("Error cargando props de mfHome:", err);
  // }

  // try {
  //   if (OtherExternalPage.getInitialProps) {
  //     props2 = await OtherExternalPage.getInitialProps(ctx);
  //   }
  // } catch (err) {
  //   console.error("Error cargando props de mfAtencion:", err);
  // }

  // return { props1, props2 };
};

export default function Page({ props1, props2 }) {
  return (
    <div>
      <h1>Ambas páginas juntas</h1>
      <ExternalPage {...props1} />
      <section>
        <h2>Atención Page</h2>
        <OtherExternalPage {...props2} />
        <h3>Hola desde login-app usando otro other external page</h3>
      </section>
    </div>
  );
}

// import "reflect-metadata";
// import ExternalPage from "mfHome/pages/index";
// import OtherExternalPage from "mfAtencion/pages/index";

// export default function Page({ props1, props2 }) {
//     return (
//       <div>
//         <h1>Ambas páginas juntas</h1>
//         <ExternalPage {...props1} />
//         <section>
//             <h2>Atención Page</h2>
//             <OtherExternalPage {...props2} />
//         </section>
//       </div>
//     );
//   }

// import "reflect-metadata";
// import ExternalPage from "mfHome/pages/index";
// import OtherExternalPage from "mfAtencion/pages/index";

// function Page({ props1, props2 }) {
//   return (
//     <div>
//       <h1>Ambas páginas juntas</h1>

//       <section>
//         <h2>Home Page (remote)</h2>
//         <ExternalPage {...props1} />
//       </section>

//       <section>
//         <h2>Atención Page (remote)</h2>
//         <OtherExternalPage {...props2} />
//       </section>
//     </div>
//   );
// }

// Page.getInitialProps = async (ctx) => {
//   let props1 = {};
//   let props2 = {};

//   try {
//     if (ExternalPage.getInitialProps) {
//       props1 = await ExternalPage.getInitialProps(ctx);
//     }
//   } catch (err) {
//     console.error("Error cargando props de mfHome:", err);
//   }

//   try {
//     if (OtherExternalPage.getInitialProps) {
//       props2 = await OtherExternalPage.getInitialProps(ctx);
//     }
//   } catch (err) {
//     console.error("Error cargando props de mfAtencion:", err);
//   }

//   return { props1, props2 };
// };

// export default Page;