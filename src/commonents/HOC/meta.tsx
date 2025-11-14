import { Helmet } from "react-helmet-async";
import "../../../public/css/bootstrap.min.css"; // ✅ Import instead of using <link>
import "../../../public/css/slick.css";
import "../../../public/css/slick-theme.css";
import "../../../public/css/nouislider.min.css";
import "../../../public/css/font-awesome.min.css";
import "../../../public/css/style.css"; 
const Meta = () => {
  return (
    <Helmet>
      <meta charSet="utf-8" />
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>Electro-Ecommerce</title>
      <link
        href="https://fonts.googleapis.com/css?family=Montserrat:400,500,700"
        rel="stylesheet"
      />
    </Helmet>
  );
};

export default Meta;
