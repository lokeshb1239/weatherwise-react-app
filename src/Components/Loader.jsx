import React from 'react'
import LoaderCss from "../assets/Loader.module.css";

export default function Loader() {
  return (
   <div id={LoaderCss.preloader}>
    <div id={LoaderCss.loader}></div>
   </div>
  );
}
