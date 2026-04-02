import { useEffect, useState } from "react";
import "./loader.css";

function SubmitLoader({ loading }) {
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    let timer;
    if (loading) {
      setShowLoader(true);
      
      timer = setTimeout(() => {
        setShowLoader(false);
      }, 3000);
    } else {
      setShowLoader(false);
    }
    return () => clearTimeout(timer);
  }, [loading]);

  if (!showLoader) return null;

  return (
    <div className="loaderContainer">
      <div className="loader"></div>
    </div>
  );
}

export default SubmitLoader;

