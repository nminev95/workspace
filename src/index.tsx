import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AddNotice } from "./AddNoticePage";
import { StrictMode } from "react";
import { store } from "./store";
const root = createRoot(document.getElementById("app")!);
import { Provider } from "react-redux";

root.render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <AddNotice />
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
