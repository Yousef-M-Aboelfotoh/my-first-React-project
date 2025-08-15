import { useEffect, useState } from "react";

// imports extirnal libraris
import axios from "axios"; // for api
import moment from "moment/moment"; // for date
import "moment/min/locales"; // for date
import { useTranslation } from "react-i18next";

// matirial Ui Imports
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";

let cancleAxios = null;

// ======= component =======
export default function WetherApp() {
  const { t, i18n } = useTranslation();
  const link =
    "https://api.openweathermap.org/data/2.5/weather?lat=30.044133&lon=31.234483&appid=93d01db558b64f557e97a19e60242dfe";
  const [dateTime, setDateTime] = useState("");
  const [temp, setTemp] = useState({
    tempNum: null,
    min: null,
    max: null,
    description: null,
    icon: null,
  });
  // stats for language
  const [dir, setDir] = useState("rtl");
  const [lang, setLang] = useState("ar");

  useEffect(() => {
    // Make a request for a user with a given ID
    setDateTime(moment().format("Do MMM YYYY"));
    moment.locale("ar");
    // calling api with axios
    axios
      .get(link, {
        cancelToken: new axios.CancelToken((e) => {
          cancleAxios = e;
        }),
      })
      .then(function (response) {
        // handle success

        const tempNum = Math.round(response.data.main.temp - 272.15);
        const min = Math.round(response.data.main.temp_min - 272.15);
        const max = Math.round(response.data.main.temp_max - 272.15);
        const description = response.data.weather[0].description;
        const icon = response.data.weather[0].icon;
        setTemp({
          tempNum: tempNum,
          min: min,
          max: max,
          description: description,
          icon: `https://openweathermap.org/img/wn/${icon}@2x.png`,
        });

        // clean up my Effict and close Request
        return () => cancleAxios();
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      })
      .finally(function () {
        // always executed
      });
  }, []);
  useEffect(() => {
    i18n.changeLanguage(lang);
  }, []);
  // functions
  function handleChangeLanguage() {
    if (lang === "ar") {
      setDir("ltr");
      setLang("en");
      moment.locale("en");
      i18n.changeLanguage("en");
    }
    if (lang === "en") {
      setDir("rtl");
      setLang("ar");
      moment.locale("ar");
      i18n.changeLanguage("ar");
    }
    setDateTime(moment().format("Do MMM YYYY"));
  }

  return (
    <>
      <Container maxWidth="sm">
        {/* Card */}
        <div
          className="Card"
          style={{
            marginTop: "15%",
            backgroundColor: "#26989C",
            borderRadius: "4px",
            Width: "100%",
            // minHeight: "50vh",
            color: "white",
            boxShadow: "6px 9px 1px rgba(73, 194, 202, 0.5)",
          }}
        >
          {/* content */}
          <div style={{}}>
            {/* city & Time */}
            <div
              dir={dir}
              style={{
                display: "flex",
                justifyContent: "space-around",
                flexWrap: "wrap",
              }}
            >
              <Typography
                variant="h2"
                gutterBottom
                style={{ marginTop: "1%", fontWeight: "600" }}
              >
                {t("Egypt")}
              </Typography>
              <Typography variant="h5" gutterBottom style={{ marginTop: "5%" }}>
                {dateTime}
              </Typography>
              <br />
              <hr style={{ width: "95%" }} />
            </div>
            {/* --------- city & Time --------- */}

            {/* degree && discription */}
            <div
              dir={dir}
              style={{ display: "flex", justifyContent: "space-between" }}
            >
              <div dir={dir} style={{ flex: "1" }}>
                {/* degree */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="h1" gutterBottom>
                    {t(temp.tempNum ?? 33)}
                  </Typography>
                  {/* TODO: img */}
                  <img src={temp.icon} alt="Wether Img" />
                </div>
                {/* --------- degree --------- */}
                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography variant="h6" gutterBottom style={{}}>
                    {t(temp.description ?? "internetProblem")}
                  </Typography>
                </div>
                {/* Min && MAx */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "center",
                  }}
                >
                  <h5>
                    {t("minTemp")} : {temp.min ?? 33}
                  </h5>
                  <h5 style={{ margin: "0 5px" }}>|</h5>
                  <h5>
                    {t("maxTemp")} : {temp.max ?? 33}
                  </h5>
                </div>
              </div>
              {/* --------- degree && discription --------- */}
              <CloudIcon
                style={{
                  fontSize: "200px",
                  color: "white",
                  flex: "1",
                  width: "100%",
                }}
              />
            </div>
          </div>
          {/* --------- content --------- */}
        </div>
        {/* --------- Card --------- */}
        <div
          dir={dir}
          style={{
            marginTop: "20px",
            width: "100%",
            display: "flex",
            justifyContent: "start",
          }}
        >
          <Button onClick={handleChangeLanguage} color="#1b777a">
            {t("lang")}
          </Button>
        </div>
      </Container>
    </>
  );
}
