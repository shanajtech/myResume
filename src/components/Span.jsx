import React from 'react'

const Span = ({ text, className}) => {
let akter = text.replace("#" , "<span class='one'>").replace("#" , "</span>");
 return (
  <h3 className={`${className}`} dangerouslySetInnerHTML = {{__html:akter}} ></h3>
  );
}

export default Span
