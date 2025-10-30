import React from "react";
const AppLayout = () => {
  return(
    <div>
        <Header/>
        <Body/>
    </div>
  );
};
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout/>);